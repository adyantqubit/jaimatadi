from rest_framework.views import APIView
from rest_framework import status
from mandir_app.api.razorpay_serializers import RazorpayOrderSerializer, TranscationModelSerializer, JyotTransactionModelSerializer
from mandir_app.api.razorpay.main import RazorpayClient
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponseBadRequest, HttpResponse
import razorpay,json
import hmac
import hashlib
from mandir_app.models import *
from mandir_app.serializers import DonationRequestSerailizer, JyotRequestSerializer
import datetime
import os
from dotenv import load_dotenv


rz_client = RazorpayClient()

class RazorpayOrderAPIView(APIView):
    """This API will create an order"""
    
    def post(self, request):
    	# Added by - Ashlekh on 11-03-2024
    	# Reason - To call load_dotenv() function for web hook secret key
        load_dotenv()
        # End of code - Ashlekh on 11-03-2024
        # Reason - To call load_dotenv() function for web hook secret key
        razorpay_order_serializer = RazorpayOrderSerializer(
            data=request.data
        )
        # print("Idddddddddddddddddddddd", self, request)
        # print("razorpayorderapiviewwww", request.data)
        # print("razorpayorderserializerrr", razorpay_order_serializer)
        
        if razorpay_order_serializer.is_valid():
            order_response = rz_client.create_order(
                amount=razorpay_order_serializer.validated_data.get("amount"),
                currency=razorpay_order_serializer.validated_data.get("currency")
            )
            # print("orderResponseee", order_response)
            # Added by - Ashlekh on 02-03-2024
            # Reason - To save razorpay orderId in donationrequest table
            if request.data.get('key') == 'donation':
                try:
                    # donation_request = DonationRequest.objects.latest('id')
                    # donation_request = DonationRequest.objects.get(id=request.data['orderId'])
                    donation_request = DonationRequest.objects.get(id=request.data['rowId'])
                    # print("donationRequesttt", donation_request)
                    donation_request.order_id = order_response['id']
                    donation_request.save()
                    serializer=DonationRequestSerailizer(donation_request)
                    

                    response = {
                            "status_code": status.HTTP_201_CREATED,
                            "message": "order created",
                            "data": order_response,
                            "details":serializer.data
                        }
                    return Response(response, status=status.HTTP_201_CREATED)
                except Exception as e:
                    # print("errorrrrrrrrrrrrrrrrrrrrr", e)
                    return Response({"error": "error"}, status=200)
            
            elif request.data.get('key') == "jyot":
                try:
                    jyot_request = JyotRequest.objects.get(id=request.data['rowId'])
                    jyot_request.order_id = order_response['id']
                    jyot_request.save()
                    serializer=JyotRequestSerializer(jyot_request)
                    
                    response = {
                            "status_code": status.HTTP_201_CREATED,
                            "message": "order created",
                            "data": order_response,
                            "details": serializer.data
                        }
                    return Response(response, status=status.HTTP_201_CREATED)
                except Exception as e:
                    return Response({"error": "error"}, status=200)

            # End of code - Ashlekh on 02-03-2024
            # Reason - To save razorpay orderId in donationrequest table

            # response = {
            #     "status_code": status.HTTP_201_CREATED,
            #     "message": "order created",
            #     "data": order_response
            # }
            # return Response(response, status=status.HTTP_201_CREATED)
        else:
            response = {
                "status_code": status.HTTP_400_BAD_REQUEST,
                "message": "bad request",
                "error": razorpay_order_serializer.errors
            }
            return Response(response, status=status.HTTP_400_BAD_REQUEST)


class TransactionAPIView(APIView):
    """This API will complete order and save the 
    transaction"""
    
    def post(self, request):
        # print("]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]")

        transaction_serializer = TranscationModelSerializer(data=request.data)
        # print("transactionSerializerrr", transaction_serializer)
        if transaction_serializer.is_valid():

            rz_client.verify_payment_signature(
                razorpay_payment_id = transaction_serializer.validated_data.get("payment_id"),
                razorpay_order_id = transaction_serializer.validated_data.get("order_id"),
                razorpay_signature = transaction_serializer.validated_data.get("signature")
            )


            transaction_serializer.save()
            response = {
                "status_code": status.HTTP_201_CREATED,
                "message": "transaction created",
                "transaction_data": transaction_serializer.data
            }
            return Response(response, status=status.HTTP_201_CREATED)
        else:
            response = {
                "status_code": status.HTTP_400_BAD_REQUEST,
                "message": "bad request",
                "error": transaction_serializer.errors
            }
            return Response(response, status=status.HTTP_400_BAD_REQUEST)
# # Added by - Ashlekh on 02-03-2024
# # Reason - For hamc function            
# def hmac_sha256(message, key):
#     message = message.encode('utf-8')
#     key = key.encode('utf-8')
#     return hmac.new(key, message, hashlib.sha256).hexdigest()
# # End of code - Ashlekh on 02-03-2024
# # Reason - For hmac function
@csrf_exempt
def payment_callback(request):

    if request.method == "POST":
        # Added by - Ashlekh on 09-03-2024
        # import os
        # from dotenv import load_dotenv
        load_dotenv()
        # print(os.getenv("RAZORPAY_KEY_SECRET"))
        body=request.body
        str_data = request.body.decode("utf-8").replace("'", '"')
        str_data = str_data.replace('didn"t', 'did not')
        signature = request.headers.get('X-Razorpay-Signature')

        # print("signature---------",signature)
        # print("str_data----------", str_data)
       
        deserialized_data = json.loads(str_data)
        web_hook_payment_id = deserialized_data['payload']['payment']['entity']['id']
        web_hook_payment_status = deserialized_data['payload']['payment']['entity']['status']
        web_hook_order_id = deserialized_data['payload']['payment']['entity']['order_id']
        request_for = deserialized_data['payload']['payment']['entity']['notes']['request_for']
        # End of code - Ashlekh on 09-03-2024
        
        try:
            
           
            rz_client.verify_webhook_signature(
                   webhook_body= request.body.decode("utf-8"),
                   webhook_signature=signature,
                    # Code changed by - Ashlekh on 11-03-2024
                    # Reason - To access webhook_secret from .env file
                    # webhook_secret= "abc"
                    webhook_secret= os.getenv("RAZERPAY_WEBHOOK_SECRET")
                    # End of Code - Ashlekh on 11-03-2024
                    # Reason - To access webhook_secret from .env file                    
                )
        
            if web_hook_payment_status == "failed":
                try:
                    payment_details = {}
                    payment_details["payment_id"] = web_hook_payment_id
                    payment_details["order_id"] = web_hook_order_id
                    payment_details["amount"] = deserialized_data["payload"]["payment"]["entity"]["amount"]
                    payment_details["payment_status"] = "फेल्ड"
                    payment_details["signature"] = signature

                    if request_for == "donation":
                        DonationRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="फेल्ड")
                        transaction_serializer = TranscationModelSerializer(data=payment_details)
                        if transaction_serializer.is_valid(raise_exception=True):
                            transaction_serializer.save()
                            response = {
                                "status_code": status.HTTP_201_CREATED,
                                "message": "transaction created",
                                "transaction_data": transaction_serializer.data
                            }
                            return HttpResponse(response,status=201)
                    
                    elif request_for == "jyot":
                        JyotRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="फेल्ड")
                        transaction_serializer = JyotTransactionModelSerializer(data=payment_details)
                        if transaction_serializer.is_valid(raise_exception=True):
                            transaction_serializer.save()
                            response = {
                                "status_code": status.HTTP_201_CREATED,
                                "message": "transaction created",
                                "transaction_data": transaction_serializer.data
                            }
                            return HttpResponse(response,status=201)
            
                except Exception as e:
                    # print("Exception in Failed================== ",e)
                    return HttpResponse(status=400)

            if web_hook_payment_status == "authorized":
                try:
                    payment_details = {}
                    payment_details["payment_id"] = web_hook_payment_id
                    payment_details["order_id"] = web_hook_order_id
                    payment_details["amount"] = deserialized_data["payload"]["payment"]["entity"]["amount"]
                    payment_details["payment_status"] = "पेंडिंग"
                    payment_details["signature"] = signature
                    
                    if request_for == "donation":
                        DonationRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="पेंडिंग")
                        transaction_serializer = TranscationModelSerializer(data=payment_details)
                        if transaction_serializer.is_valid(raise_exception=True):
                    
                            transaction_serializer.save()
                            response = {
                                "status_code": status.HTTP_201_CREATED,
                                "message": "transaction created",
                                "transaction_data": transaction_serializer.data
                            }
                            return HttpResponse(response,status=201)
                    
                    elif request_for == "jyot":
                        JyotRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="पेंडिंग")
                        transaction_serializer = JyotTransactionModelSerializer(data=payment_details)
                        if transaction_serializer.is_valid(raise_exception=True):
                    
                            transaction_serializer.save()
                            response = {
                                "status_code": status.HTTP_201_CREATED,
                                "message": "transaction created",
                                "transaction_data": transaction_serializer.data
                            }
                            return HttpResponse(response,status=201)
                  
                except Exception as e:
                    # print("Exception in Authorized================== ",e)
                    return HttpResponse(status=400)
                    
            if web_hook_payment_status == "captured":
                try:
                    payment_details = {}
                    payment_details["payment_id"] = web_hook_payment_id
                    payment_details["order_id"] = web_hook_order_id
                    payment_details["amount"] = deserialized_data["payload"]["payment"]["entity"]["amount"]
                    payment_details["payment_status"] = "कंप्लीटेड"
                    payment_details["signature"] = signature

                    if request_for == "donation":
                        DonationRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="कंप्लीटेड")

                        transaction_object = DonationTransaction.objects.get(order_id=web_hook_order_id)
                        transaction_object.payment_status = "कंप्लीटेड"
                        transaction_object.save()
                        
                        response = {
                            "status_code": status.HTTP_200_OK,
                            "message": "transaction captured",
                        }
                        return HttpResponse(response,status=200)

                    elif request_for == "jyot":
                        # Code modified by - Ashlekh on 10-03-2024
                        # Reason - Save method was not calling and we were not able to generate receipt no
                        # JyotRequest.objects.filter(order_id=web_hook_order_id).update(payment_status="कंप्लीटेड")
                        jyotRequest=JyotRequest.objects.get(order_id=web_hook_order_id)
                        jyotRequest.payment_status="कंप्लीटेड"
                        jyotRequest.save()
                        # End of code - Ashlekh on 10-03-2024
                        # Reason - Save method was not calling and we were not able to generate receipt no

                        transaction_object = JyotTransaction.objects.get(order_id=web_hook_order_id)
                        transaction_object.payment_status = "कंप्लीटेड"
                        transaction_object.save()
                        
                        response = {
                            "status_code": status.HTTP_200_OK,
                            "message": "transaction captured",
                        }
                        return HttpResponse(response,status=200)
                    
                except Exception as e:
                    # print("Exception in Captured================== ",e)
                    return HttpResponse(status=400)
        except Exception as verification_exception:
            # print("Exception in verification================== ",verification_exception)
            return HttpResponse(status=400)
            

# Added by - Ashlekh on 04-03-2024
# Reason - API for jyot
# class RazorpayOrderForJyotAPIView(APIView):
#     """This API will create order for Jyot"""
    
    # def post(self, request):
        razorpay_order_serializer = RazorpayOrderSerializer(
            data=request.data
        )
        
        if razorpay_order_serializer.is_valid():
            order_response = rz_client.create_order(
                amount=razorpay_order_serializer.validated_data.get("amount"),
                currency=razorpay_order_serializer.validated_data.get("currency")
            )
            
            try:
                # donation_request = DonationRequest.objects.latest('id')
                jyot_request = JyotRequest.objects.get(id=request.data['orderId'])
                # print("donationRequesttt", donation_request)
            except Exception as e:
                # print("errorrrrrrrrrrrrrrrrrrrrr", e)
                return Response({"error": "error"}, status=200)

            jyot_request.order_id = order_response['id']
            jyot_request.save()

            response = {
                "status_code": status.HTTP_201_CREATED,
                "message": "order created",
                "data": order_response
            }
            return Response(response, status=status.HTTP_201_CREATED)
        else:
            response = {
                "status_code": status.HTTP_400_BAD_REQUEST,
                "message": "bad request",
                "error": razorpay_order_serializer.errors
            }
            return Response(response, status=status.HTTP_400_BAD_REQUEST)
# End of code - Ashlekh on 04-03-2024
# Reason - API for jyot