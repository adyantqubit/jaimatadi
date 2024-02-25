from rest_framework.views import APIView
from rest_framework import status
from mandir_app.api.razorpay_serializers import RazorpayOrderSerializer, TranscationModelSerializer
from mandir_app.api.razorpay.main import RazorpayClient
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponseBadRequest, HttpResponse
import razorpay


rz_client = RazorpayClient()

class RazorpayOrderAPIView(APIView):
    """This API will create an order"""
    
    def post(self, request):
        razorpay_order_serializer = RazorpayOrderSerializer(
            data=request.data
        )
        if razorpay_order_serializer.is_valid():
            order_response = rz_client.create_order(
                amount=razorpay_order_serializer.validated_data.get("amount"),
                currency=razorpay_order_serializer.validated_data.get("currency"),
                # name=razorpay_order_serializer.validated_data.get("name")

            )
            response = {
                "status_code": status.HTTP_201_CREATED,
                "message": "order created",
                "data": order_response
            }
            print(response,'checkkkkkk')
            return Response(response, status=status.HTTP_201_CREATED)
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
        print(request,'jjj')
        transaction_serializer = TranscationModelSerializer(data=request.data)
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

@csrf_exempt
def payment_callback(request):
    print("hjhhhhhhhhhhhhhhhhhhh")

    if request.method == "POST":

        data = request.POST
        signature = request.headers.get('X-Razorpay-Signature')

        # Verify signature
        try:
            # client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
            # client = RazorpayClient()
            client = razorpay.Client(auth=(
                "rzp_test_H0DUa7BEfkphJ3",
                "ZCorvLUfzWdiuikrEE3EywuM"
                )
            )
            client.utility.verify_webhook_signature(data, signature)
        except razorpay.errors.SignatureVerificationError:
            return HttpResponseBadRequest("Invalid signature")

        # Get payment details
        payment_id = data['payload']['payment']['entity']['id']
        status = data['payload']['payment']['entity']['status']

        # Update payment status in your database
        if status == 'captured':
            # Payment successful
            # Update payment status in your database
            # Example: Payment.objects.filter(payment_id=payment_id).update(status='captured')
            return HttpResponse(status=200)
        else:
            # Payment failed or pending
            # Handle failed or pending payment scenario
            return HttpResponse(status=200)

    return HttpResponseBadRequest("Invalid request")