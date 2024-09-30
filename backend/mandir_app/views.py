from django.conf import settings


from django.shortcuts import render
from rest_framework.views import APIView
from .models import *
from .serializers import *
from rest_framework.response import Response
from backend.constants import constants
from datetime import datetime
from django.shortcuts import render, redirect
from django.views.generic.base import RedirectView
from django.utils.timezone import timedelta
from django.utils.timezone import datetime
from django.db.models import Sum
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, renderer_classes
from rest_framework.renderers import JSONRenderer, TemplateHTMLRenderer

import uuid
import requests

from cashfree_pg.models.create_order_request import CreateOrderRequest
from cashfree_pg.api_client import Cashfree
from cashfree_pg.models.customer_details import CustomerDetails
from cashfree_pg.models.order_meta import OrderMeta

from dotenv import load_dotenv
import os

load_dotenv()


# Create your views here.


# Added by - Ashish Dewangan on 11-01-2024
# Reason - API to get details of all pages on frontend
class AllDetailsView(APIView):
    def get(self, request):
        websiteContent = WebsiteContents.objects.all()
        websiteConentsSerializer = WebsiteContentSerializer(websiteContent, many=True)
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # socialLinks = SocialLinks.objects.all()
        socialLinks = SocialLinks.objects.all().order_by("id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        socialLinksSerializer = SocialLinksSerializer(socialLinks, many=True)

        # Added by - Ashish Dewangan on 12-01-2024
        # Reason - To send details of gods data to frontend
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # detailsOfGods = DetailsOfGods.objects.all()
        detailsOfGods = DetailsOfGods.objects.all().order_by("id")
        detailsOfGodsSerializer = DetailsOfGodsSerializer(detailsOfGods, many=True)
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # End of code addition by - Ashish Dewangan on 12-01-2024
        # Reason - To send details of gods data to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery images to frontend
        # galleryImages = GalleryImage.objects.all()
        # galleryImageSerializer = GalleryImageSerializer(galleryImages,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery images to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery videos to frontend
        # galleryVideos = GalleryVideo.objects.all().order_by("id")
        # galleryvideoSerializer = GalleryVideoSerializer(galleryVideos,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery videos to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send live video link to frontend
        # liveVideo = LiveVideo.objects.all()
        # liveVideoSerializer = LiveVideoSerializer(liveVideo,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send live video link to frontend

        # Added by - Ashlekh on 14-01-2024
        # Reason - To send cover photos

        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # coverPhotos = CoverPhotos.objects.all()
        coverPhotos = CoverPhotos.objects.all().order_by("id")
        coverPhotosSerializer = CoverPhotosSerializer(coverPhotos, many=True)
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # End of code addition by - Ashlekh on 14-01-2024
        # Reason - To send cover photos

        # Added by - Ashlekh on 17-01-2024
        # Reason - To send Home page photos
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # homePagePhotos = HomePagePhotos.objects.all()
        homePagePhotos = HomePagePhotos.objects.all().order_by("id")
        homePagePhotosSerializer = HomePagePhotosSerializer(homePagePhotos, many=True)
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # End of code addition by - Ashlekh on 17-01-2024
        # Reason - To send Home page photos

        # Added by - Ashlekh on 17-01-2024
        # Reason - To send mandir members in frontend
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # mandirMembers = MandirMembers.objects.all()
        mandirMembers = MandirMembers.objects.all().order_by("id")
        mandirMembersSerializer = MandirMembersSerializer(mandirMembers, many=True)
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # End of code addition by - Ashlekh on 17-01-2024
        # Reason - To send mandir members in frontend

        # Added by - Ashish Dewangan on 15-01-2024
        # Reason - To send contact us details to frontend
        # contactUsDetails = ContactUsDetails.objects.all()
        # contactUsDetailsSerializer = ContactUsDetailsSerializer(contactUsDetails,many=True)
        # End of code addition by - Ashish Dewangan on 15-01-2024
        # Reason - To send contact us details to frontend

        return Response(
            {
                "website_contents": (
                    websiteConentsSerializer.data[0]
                    if websiteConentsSerializer.data
                    else None
                ),
                "social_links": socialLinksSerializer.data,
                # Added by - Ashish Dewangan on 12-01-2024
                # Reason - To send details of gods data to frontend
                "details_of_gods": detailsOfGodsSerializer.data,
                # End of code addition by - Ashish Dewangan on 12-01-2024
                # Reason - To send details of gods data to frontend
                # Added by - Ashish Dewangan on 13-01-2024
                # Reason - To send gallery images to frontend
                # 'gallery_images' : galleryImageSerializer.data,
                # End of code addition by - Ashish Dewangan on 13-01-2024
                # Reason - To send gallery images to frontend
                # Added by - Ashish Dewangan on 13-01-2024
                # Reason - To send gallery images to frontend
                # 'gallery_videos' : galleryvideoSerializer.data,
                # End of code addition by - Ashish Dewangan on 13-01-2024
                # Reason - To send gallery images to frontend
                # Added by - Ashish Dewangan on 13-01-2024
                # Reason - To send live video link to frontend
                # 'live_video': liveVideoSerializer.data[0] if liveVideoSerializer.data else None,
                # Added by - Ashish Dewangan on 13-01-2024
                # Reason - To send live video link to frontend
                # Added by - Ashlekh on 14-01-2024
                # Reason - To send cover photos
                "cover_photos": coverPhotosSerializer.data,
                # End of code addition by - Ashlekh on 14-01-2024
                # Reason - To send cover photos
                # Added by - Ashlekh on 17-01-2024
                # Reason - To send home page photos
                "home_page_photos": homePagePhotosSerializer.data,
                # End of code addition by - Ashlekh on 17-01-2024
                # Reason - To send home page photos
                # Added by - Ashlekh on 17-01-2024
                # Reason - To send mandir members in frontend
                "mandir_members": mandirMembersSerializer.data,
                # End of code addition by - Ashlekh on 17-01-2024
                # Reason - To send mandir members in frontend
                # Added by - Ashish Dewangan on 15-01-2024
                # Reason - To send contact us details to frontend
                # 'contact_us_details': contactUsDetailsSerializer.data[0] if contactUsDetailsSerializer.data else None,
                # Added by - Ashish Dewangan on 13-01-2024
                # Reason - To send contact us details frontend
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - API to get details of all pages on frontend


# Added by - Ashish Dewangan on 18-01-2024
# Reason - API to apply crud operation on ContactUsRequest
class ContactUsRequestView(APIView):
    def post(self, request):
        contactUsRequestSerializer = ContactUsRequestSerializer(data=request.data)
        try:
            if contactUsRequestSerializer.is_valid(raise_exception=True):
                contactUsRequestSerializer.save()
                return Response(
                    {
                        "message": constants.get(
                            "CONTACTUS_REQUEST_SAVED_SUCCESSFULLY_TEXT"
                        )
                    },
                    status=200,
                )
        except Exception as e:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


# End of code addition by - Ashish Dewangan on 18-01-2024
# Reason - API to apply crud operation on ContactUsRequest


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for ContactUsDetails
class ContactUsDetailsView(APIView):
    def get(self, request):
        # contactUsDetails = ContactUsDetails.objects.all()
        contactUsDetails = ContactUsDetails.objects.all().order_by("-id")
        contactUsDetailsSerializer = ContactUsDetailsSerializer(
            contactUsDetails, many=True
        )
        return Response(
            {
                "contact_us_details": (
                    contactUsDetailsSerializer.data[0]
                    if contactUsDetailsSerializer.data
                    else None
                )
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for ContactUsDetails


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for Gallery
class GalleryView(APIView):
    def get(self, request):
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # galleryImages = GalleryImage.objects.all()
        galleryImages = GalleryImage.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        galleryImageSerializer = GalleryImageSerializer(galleryImages, many=True)

        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # galleryVideos = GalleryVideo.objects.all()
        galleryVideos = GalleryVideo.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        galleryvideoSerializer = GalleryVideoSerializer(galleryVideos, many=True)

        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # liveVideo = LiveVideo.objects.all()
        liveVideo = LiveVideo.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        liveVideoSerializer = LiveVideoSerializer(liveVideo, many=True)

        return Response(
            {
                "gallery_images": galleryImageSerializer.data,
                "gallery_videos": galleryvideoSerializer.data,
                "live_video": (
                    liveVideoSerializer.data[0] if liveVideoSerializer.data else None
                ),
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for Gallery


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for about us
class AboutUsDetailsView(APIView):
    def get(self, request):
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # websiteContent = WebsiteContents.objects.all()
        websiteContent = WebsiteContents.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        websiteContentSerializer = WebsiteContentSerializer(websiteContent, many=True)
        return Response(
            {
                "about_us": (
                    websiteContentSerializer.data[0]["about_us"]
                    if websiteContentSerializer.data
                    else None
                ),
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for about us


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for privacy policy
class PrivacyPolicyView(APIView):
    def get(self, request):
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # websiteContent = WebsiteContents.objects.all()
        websiteContent = WebsiteContents.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        websiteContentSerializer = WebsiteContentSerializer(websiteContent, many=True)
        return Response(
            {
                "privacy_policy": (
                    websiteContentSerializer.data[0]["privacy_policy"]
                    if websiteContentSerializer.data
                    else None
                ),
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for privacy policy


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for terms and conditions
class TermsAndConditionsView(APIView):
    def get(self, request):
        # Added by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        # websiteContent = WebsiteContents.objects.all()
        websiteContent = WebsiteContents.objects.all().order_by("-id")
        # End of code addition by - Ashish Dewangan on 22-01-2024
        # Reason - Added order by id before submiting the data to backend
        websiteContentSerializer = WebsiteContentSerializer(websiteContent, many=True)
        return Response(
            {
                "terms_and_conditions": (
                    websiteContentSerializer.data[0]["terms_and_conditions"]
                    if websiteContentSerializer.data
                    else None
                ),
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for terms and conditions


# Added by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for about god
class DetailsOfGodView(APIView):
    def get(self, request, detailId):
        detailsOfGod = DetailsOfGods.objects.get(id=detailId)
        detailsOfGodSerializer = DetailsOfGodsSerializer(detailsOfGod)
        return Response(
            {
                "details_of_god": detailsOfGodSerializer.data,
            },
            status=200,
        )


# End of code addition by - Ashish Dewangan on 20-01-2024
# Reason - Added API class for about god


# Added by - Ashish Dewangan on 25-01-2024
# Reason - Added API class for jyot
class JyotView(APIView):
    def get(self, request):
        try:
            # Code changed by - Ashlekh on 22-02-2024
            # Reason - For serializing jyot
            # parv = Parv.objects.filter(is_selected=True).first()
            # parvSerializer = ParvSerializer(parv)
            jyot = Jyot.objects.all().order_by("id")
            # Addition by Om Shrivastava on 30-03-24
            # Reason : Need to add is active functionality 
            jyot_name = jyot.filter(is_active=True)
            jyotSerializer = JyotSerializer(jyot_name, many=True)
            # End of addition by Om Shrivastava on 30-03-24
            # Reason : Need to add is active functionality 
            # End of change - Ashlekh on 22-02-2024
            # Reason - For serializing jyot

            jyotType = JyotType.objects.all().order_by("id")
            jyotTypeSerializer = JyotTypeSerializer(jyotType, many=True)

            paymentDetails = PaymentDetails.objects.first()
            paymentDetailsSerializer = PaymentDetailsSerializer(paymentDetails)

            return Response(
                {
                    # Code changed by - Ashlekh on 22-02-2024
                    # Reason - For serializing jyot
                    # "parv": parvSerializer.data if parvSerializer.data else None,
                    "jyot": jyotSerializer.data if jyotSerializer.data else None,
                    # End of code - Ashlekh on 22-02-2024
                    # Reason - For serializing jyot
                    "jyot_type": jyotTypeSerializer.data,
                    "payment_details": paymentDetailsSerializer.data,
                },
                status=200,
            )
        except Exception as ee:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)

    def post(self, request):

        # Added by - Ashlekh on 29-02-2024
        # Reason - To store jyotId and to store its fromDate & endDate
        jyotId = request.data["jyot"]
        jyot = Jyot.objects.get(id=jyotId)
        fromDate = jyot.fromDate
        endDate = jyot.endDate
        # End of code - Ashlekh on 29-02-2024
        # Reason - To store jyotId and to store its fromDate & endDate

        try:
            data = {}
            # Code changed by - Ashlekh on 22-02-2024
            # Reason - To add jyot and remove parv
            # data["parv"] = request.data["parv"]
            data["jyot"] = request.data["jyot"]
            # End of code - Ashlekh on 22-02-2024
            # Reason - To add jyot and remove parv
            data["jyot_type"] = request.data["jyot_type"]
            data["name"] = request.data["name"]
            data["dob"] = request.data["dob"]
            data["gender"] = request.data["gender"]
            data["address"] = request.data["address"]
            data["contact_number"] = request.data["contact_number"]
            # Modification and addition by Om Shrivastava on 29-01-24
            # Reason : No need to show this field
            # data["date"] = request.data["date"]
            # End of Modification and addition by Om Shrivastava on 29-01-24
            # Reason : No need to show this field
            data["amount"] = request.data["amount"]
            # Modification and addition by Om Shrivastava on 29-01-24
            # Reason : No need to show this field
            # data["payment_status"] = request.data["payment_status"]
            # End of Modification and addition by Om Shrivastava on 29-01-24
            # Reason : No need to show this field
            # Addition by Om Shrivastava on 30-01-24
            # Reason : Need to set from date and to date for the save jyot data
            # Code changed by - Ashlekh on 28-02-2024
            # Reason - To store dates using jyotId
            # data["fromDate"] = request.data["fromDate"]
            # data["endDate"] = request.data["endDate"]
            data["fromDate"] = fromDate
            data["endDate"] = endDate
            # End of code - Ashlekh on 28-02-2024
            # Reason - To store dates using jyotId
            # End of Addition by Om Shrivastava on 30-01-24
            # Reason : Need to set from date and to date for the save jyot data
            lastJyotRequest = JyotRequest.objects.last()

            if lastJyotRequest != None:
                lastReceiptNumber = lastJyotRequest.receipt_number
                number = int(lastReceiptNumber[6:])
                number = number + 1
            else:
                number = 1

            data["receipt_number"] = (
                str("{:02d}".format(datetime.now().month))
                + str(datetime.now().year)
                + str(number)
            )
            jyotRequestSerializer = JyotRequestSerializer(data=data)
            try:
                if jyotRequestSerializer.is_valid(raise_exception=True):
                    jyotRequest = jyotRequestSerializer.save()
                    # Added by - Ashlekh on 29-09-2024
                    # Reason - To create order and payment session id of cashfree in jyot
                    name = jyotRequestSerializer.data["name"]
                    mobile_number = jyotRequestSerializer.data["contact_number"]
                    amount = jyotRequestSerializer.data["amount"]
                    userOrderId = "order_" + str(uuid.uuid4())
                    cashfree_payment_session_id = None
                    cashfree_order_id = None
                    Cashfree.XClientId = os.getenv("CASHFREE_CLIENT_ID")
                    Cashfree.XClientSecret = os.getenv("CASHFREE_CLIENT_SECRET")
                    
                    Cashfree.XEnvironment = settings.CASHFREE_ENVIRONMENT
                    x_api_version = settings.CASHFREE_X_API_VERSION
                    customerDetails = CustomerDetails(customer_id=str(mobile_number), customer_phone=mobile_number,customer_name="jyot_customer")
                    orderMeta = OrderMeta(return_url=f"{settings.CASHFREE_RETURN_URL}/jyot-status-loader?order_id={userOrderId}",)
                    createOrderRequest = CreateOrderRequest(order_amount=float(amount), order_currency="INR", customer_details=customerDetails,order_meta=orderMeta)
                    try:
                        api_response = Cashfree().PGCreateOrder(x_api_version, createOrderRequest, None, None)
                        cashfree_order_id = api_response.data.order_id
                        cashfree_payment_session_id = api_response.data.payment_session_id
                        jyotRequest.cashfree_order_id = cashfree_order_id
                        jyotRequest.cashfree_payment_session_id = cashfree_payment_session_id
                        jyotRequest.user_order_id = userOrderId
                        jyotRequest.save()
                    except Exception as e:
                        print("Error in Cashfree Order creation", e)
                        return Response({"error": "Please try again"}, status=200)
                    # End of code - Ashlekh on 29-09-2024
                    # Reason - To create order and payment session id of cashfree in jyot
                    return Response(
                        {
                            "message": constants.get(
                                "JYOT_REQUEST_SUBMITED_SUCCESSFULLY_TEXT"
                            ),
                            "jyot_request_details": jyotRequestSerializer.data,
                            # Added by - Ashlek on 29-09-2024
                            # Reason - To send cash free order id and payment session id
                            "order_id": cashfree_order_id,
                            "payment_session_id": cashfree_payment_session_id,
                            # End of code - Ashlekh on 29-09-2024
                            # Reason - To send cash free order id and payment session id
                        },
                        status=200,
                    )
            except Exception as e:
                print("Error in Cashfree order creation in Jyot", e)
                return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)
        except Exception as ee:
            print("Error in Jyot Request", ee)
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - Added API class for jyot

# Added by - Ashlekh on 28-09-2024
# Reason - To add function for donation and jyot webhook
@csrf_exempt
@api_view(('POST',))
@renderer_classes((JSONRenderer,))
def webhook_payment_status(request):

    if request.method == "POST":
        raw_body = request.body
        # Decode the raw body bytes into a string
        decoded_body = raw_body.decode('utf-8')
        data=request.data["data"]
        #verify_signature
        # print("===========webhook_response",data)
        timestamp = request.headers['x-webhook-timestamp']
        signature = request.headers['x-webhook-signature']
          
        cashfree = Cashfree()
        cashfree.XClientId =  os.getenv("CASHFREE_CLIENT_ID")
        cashfree.XClientSecret = os.getenv("CASHFREE_CLIENT_SECRET")
        try:
            cashfreeWebhookResponse = cashfree.PGVerifyWebhookSignature(signature, decoded_body, timestamp)
            # print("===========webhook_response",cashfreeWebhookResponse)
            order_id=data["order"]["order_id"]
            payment_status=data["payment"]["payment_status"]
            # print("=======webhook_response===payment_status",payment_status)
            order_for=data["customer_details"]["customer_name"]
            # print("=======webhook_response===customername",order_for)

            if order_for=="donation_customer":
                donationRequest=DonationRequest.objects.get(cashfree_order_id=order_id)
                if payment_status=="SUCCESS":
                    donationRequest.payment_status= "कंप्लीटेड"
                    donationRequest.payment_failure_reason= "पेमेंट सफल रहा"
                if payment_status=="FAILED":
                    donationRequest.payment_status= "फेल्ड"
                    donationRequest.payment_failure_reason= "भुगतान विफल रहा"
                if payment_status=="PENDING":
                    donationRequest.payment_status= "पेंडिंग"        
                    donationRequest.payment_failure_reason= "भुगतान रुका हुआ है"
                if payment_status=="CANCELLED":
                    donationRequest.payment_status= "कैंसल्ड"
                    donationRequest.payment_failure_reason= "भुगतान रद्द कर दिया गया"
                if payment_status=="USER_DROPPED":
                    donationRequest.payment_failure_reason = "उपयोगकर्ता ने भुगतान छोड़ दिया है"

                donationRequest.save()
                return Response({"success":"success"}, status=200)
            else:
                jyotRequest=JyotRequest.objects.get(cashfree_order_id=order_id)
                if payment_status=="SUCCESS":
                    jyotRequest.payment_status= "कंप्लीटेड"
                    jyotRequest.payment_failure_reason= "पेमेंट सफल रहा"
                if payment_status=="FAILED":
                    jyotRequest.payment_status= "फेल्ड"
                    jyotRequest.payment_failure_reason= "भुगतान विफल रहा"
                if payment_status=="PENDING":
                    jyotRequest.payment_status= "पेंडिंग"  
                    jyotRequest.payment_failure_reason= "भुगतान रुका हुआ है"      
                if payment_status=="CANCELLED":
                    jyotRequest.payment_status= "कैंसल्ड"
                    jyotRequest.payment_failure_reason= "भुगतान रद्द कर दिया गया"
                if payment_status=="USER_DROPPED":
                    jyotRequest.payment_failure_reason= "उपयोगकर्ता ने भुगतान छोड़ दिया है"
                jyotRequest.save()
                return Response({"success":"success"}, status=200)

        except Exception as e:
            print("Exception occured in webhook response",e)
            return Response({"error":"Something went wrong"},200)

@csrf_exempt
@api_view(('POST',))
@renderer_classes((JSONRenderer,))
def jyot_payment_status(request):

    if request.method == "POST":
        raw_body = request.body
        # Decode the raw body bytes into a string
        decoded_body = raw_body.decode('utf-8')
        data=request.data["data"]
        # print("===========jyot_payment_status",data)
        #verify_signature
        timestamp = request.headers['x-webhook-timestamp']
        signature = request.headers['x-webhook-signature']
          
        cashfree = Cashfree()
        cashfree.XClientId =  os.getenv("CASHFREE_CLIENT_ID")
        cashfree.XClientSecret = os.getenv("CASHFREE_CLIENT_SECRET")
        try:
            cashfreeWebhookResponse = cashfree.PGVerifyWebhookSignature(signature, decoded_body, timestamp)
            # print("===========jyot_payment_status",cashfreeWebhookResponse)
            order_id=data["order"]["order_id"]
            payment_status=data["payment"]["payment_status"]
            # print("=======jyot_payment_status===payment_status",payment_status)
            jyotRequest=JyotRequest.objects.get(cashfree_order_id=order_id)
            if payment_status=="SUCCESS":
                jyotRequest.payment_status= "कंप्लीटेड"
                jyotRequest.payment_failure_reason= "Payment Completed"
            if payment_status=="FAILED":
                jyotRequest.payment_status= "फेल्ड"
                jyotRequest.payment_failure_reason= "भुगतान विफल रहा"
            if payment_status=="PENDING":
                jyotRequest.payment_status= "पेंडिंग"  
                jyotRequest.payment_failure_reason= "भुगतान रुका हुआ है"      
            if payment_status=="CANCELLED":
                jyotRequest.payment_status= "कैंसल्ड"
                jyotRequest.payment_failure_reason= "भुगतान रद्द कर दिया गया"
            if payment_status=="USER_DROPPED":
                jyotRequest.payment_failure_reason= "उपयोगकर्ता ने भुगतान छोड़ दिया है"
            jyotRequest.save()
            return Response({"success":"success"}, status=200)
        except Exception as e:
            print("Exception occured in jyot payment status", e)
            return Response({"error":"Something went wrong"},200)     
# End of code - Ashlekh on 28-09-2024
# Reason - To add function for donation and jyot webhook

# Added by - Ashlekh on 30-09-2024
# Reason - To have API (when user drop payment)
class CancelDonationRequest(APIView):
    def post(self,request):
        try:
            donation_request_id = request.data["donation_request_id"]
            donation_request = DonationRequest.objects.get(id=donation_request_id)
            donation_request.payment_status="कैंसल्ड"
            donation_request.save()
            return Response({"message":"Request cancelled successfully"}, status=200)   
        except Exception as e:
            print(" Error in CancelDonationRequest",e)
            return Response({"error":"Something went wrong"}, status=200)         

class CancelJyotRequest(APIView):
    def post(self,request):
        try:
            jyot_request_id = request.data["jyot_request_id"]
            jyot_request = JyotRequest.objects.get(id=jyot_request_id)
            jyot_request.payment_status="कैंसल्ड"
            jyot_request.save()
            return Response({"message":"Request cancelled successfully"}, status=200)   
        except Exception as e:
            print("Error in CancelJyotRequest",e)
            return Response({"error":"Something went wrong"}, status=200) 
# End of code - Ashlekh on 30-09-2024
# Reason - To have API (when user drop payment)
        
# Added by - Ashlekh on 28-09-2024
# Reason - To post cashfree order_id for donation
class CashfreeDonationOrderView(APIView):
    def post(self, request, order_id):
        try:
            # donationRequest = DonationRequest.objects.get(user_order_id=order_id)
            # url = settings.CASHFREE_ORDER_API_URL+donationRequest.cashfree_order_id
            # headers = {
            #     "x-api-version": settings.CASHFREE_X_API_VERSION, 
            #     "x-client-id": os.getenv("CASHFREE_CLIENT_ID"), 
            #     "x-client-secret": os.getenv("CASHFREE_CLIENT_SECRET")
            # }
            # r = requests.get(url, headers=headers)
            # # if r.json()["order_status"] == "PAID":
            # return Response({"donation_request_id":donationRequest.id,
            #                     "order_status": r.json()["order_status"],
            #                 },  status=200)
            # # return Response({"donation_request_id":donationRequest.id}, status=200)
            donationRequest = DonationRequest.objects.get(user_order_id=order_id)
            return Response({"donation_request_id":donationRequest.id,
                                "payment_status": donationRequest.payment_status,
                                "payment_failure_reason": donationRequest.payment_failure_reason,
                            },  status=200)
        except Exception as e:
            print("Error on Cashfree Order View in Donation", e)  
            return Response({"error":"Something went wrong"}, status=200)
# End of code - Ashlekh on 28-09-2024
# Reason - To add cashfree order_id for donation

# Added by - Ashlekh on 29-09-2024
# Reason - To add cashfree order_id for jyot
class CashfreeJyotOrderView(APIView):
    def post(self, request, order_id):
        try:
            # jyotRequest = JyotRequest.objects.get(user_order_id=order_id)
            # url = settings.CASHFREE_ORDER_API_URL+jyotRequest.cashfree_order_id
            # headers = {
            #     "x-api-version": settings.CASHFREE_X_API_VERSION, 
            #     "x-client-id": os.getenv("CASHFREE_CLIENT_ID"), 
            #     "x-client-secret": os.getenv("CASHFREE_CLIENT_SECRET")
            # }
            # r = requests.get(url, headers=headers)
            # return Response({"jyot_request_id":jyotRequest.id,
            #                     "order_status": r.json()["order_status"],
            #                 },  status=200)
            jyotRequest = JyotRequest.objects.get(user_order_id=order_id)
            return Response({"jyot_request_id":jyotRequest.id,
                                "payment_status": jyotRequest.payment_status,
                                "payment_failure_reason": jyotRequest.payment_failure_reason,
                            },  status=200)
        except Exception as e:
            print("Error in Cashfree Order View in Jyot", e)
            return Response({"error":"Something went wrong"}, status=200)
# End of code - Ashlekh on 29-09-2024
# Reason - To add cashfree order_id for jyot
# Added by - Ashish Dewangan on 27-01-2024
# Reason - Added API class for jyot receipt
class JyotReceiptView(APIView):
    def get(self, request, jyotRequestId):
        try:
            jyotRequest = JyotRequest.objects.get(id=jyotRequestId)
            jyotReceiptSerializer = JyotReceiptSerializer(jyotRequest)
            return Response(
                {
                    "jyot_receipt": jyotReceiptSerializer.data,
                },
                status=200,
            )
        except Exception as e:
            return Response(
                {
                    "error": constants.get("JYOT_RECEIPT_NOT_FOUND"),
                },
                status=404,
            )


# End of addition by - Ashish Dewangan on 27-01-2024
# Reason - Added API class for jyot receipt


# Added by - Ashlekh on 29-01-2024
# Reason - API claas for jyot receipt history
class JyotReceiptHistoryView(APIView):
    def get(self, request, mobileNumber):
        try:
            jyotReceiptHistory = JyotRequest.objects.filter(
                contact_number=mobileNumber
            ).order_by("-id")
            jyotReceiptHistorySerializer = JyotReceiptSerializer(
                jyotReceiptHistory, many=True
            )
            # Code commented and added by - Ashlekh on 05-02-2024
            # Reason - To send not found message
            # return Response(
            #     {"jyot_receipt_history": jyotReceiptHistorySerializer.data},
            #     status=200,
            # )
            if not jyotReceiptHistorySerializer.data:
                return Response(
                    {"message": constants.get("JYOT_RECEIPT_HISTORY_NOT_FOUND")},
                    status=200,
                )
            else:
                return Response(
                    {"jyot_receipt_history": jyotReceiptHistorySerializer.data},
                    status=200,
                )
            # End of comment and addition by - Ashlekh on 05-02-2024
            # Reason - To send not found message
        except Exception as e:
            return Response(
                {
                    "error": "Not Found",
                },
                status=404,
            )

        # jyotReceiptHistory = JyotRequest.objects.all().order_by("-id")
        # # jyotReceiptHistory = JyotRequest.objects.filter(contact_number=mobileNumber).order_by("-id")
        # jyotReceiptHistorySerializer = JyotReceiptSerializer(jyotReceiptHistory, many=True)
        # return Response(
        #     {
        #         "jyot_receipt_history": jyotReceiptHistorySerializer.data,
        #     },
        #     status=200,
        # )

    # def post(self, request):
    #     jyotRequestSerializer = JyotRequestSerializer(data=request.data)
    #     try:
    #         if jyotRequestSerializer.is_valid(raise_exception=True):
    #             jyotRequestSerializer.save()
    #             return Response(
    #                 {
    #                     "message": "Jyot request saved successfully.",
    #                 },
    #                 status=200
    #             )
    #     except Exception as e:
    #         return Response({"error": "An error occurred. Please try again."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# End of code addition by - Ashlekh on 29-01-2024
# Reason - API class for jyot receipt history


# Added by - Om Shrivastava on 31-01-24
# Reason - API to apply post operation for the email subscription
class EmailRequestView(APIView):
    def post(self, request):
        emailSubscirptionSerailizer = EmailSubscriptionSerializer(data=request.data)
        try:
            if emailSubscirptionSerailizer.is_valid(raise_exception=True):
                emailSubscirptionSerailizer.save()
                return Response(
                    {"message": constants.get("EMAIL_REQUEST_SUCCESSFULLY_TEXT")},
                    status=200,
                )
        except Exception as e:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


# End of code addition by - Om Shrivastava on 31-01-24
# Reason - API to apply post operation for the email subscription


# Added by - Ashlekh on 01-02-2024
# Reason - For getting whatsapp number
class WhatsAppDetailsView(APIView):
    def get(self, request):
        try:
            website_contents = WebsiteContents.objects.first()
            contact_details = ContactUsDetails.objects.first()

            contactSerializer = ContactUsDetailsSerializer(contact_details)
            websiteSerializer = WebsiteContentSerializer(website_contents)

            response_data = {
                "contact_number1": contactSerializer.data["contact_number1"],
                "header_logo": websiteSerializer.data["header_logo"],
                # Addition by Om Shrivastava on 14-02-24
                # Reason : Get the donation description data
                "donation_description": websiteSerializer.data["donation_description"],
                # End of Addition by Om Shrivastava on 14-02-24
                # Reason : Get the donation description data
            }

            return Response(response_data, status=200)

        except Exception as e:
            return Response({"error": "Not Found"}, status=200)


# End of code addition by - Ashlekh on 01-02-2024
# Reason - For getting whatsapp number


# Added by - Ashlekh on 11-02-2024
# Reason - For getting temple trustee details
class TempleTrusteeView(APIView):
    def get(self, request):
        try:
            templeTrustees = TempleTrustee.objects.all().order_by("-id")
            templeTrusteeSerializer = TempleTrusteeSerializer(templeTrustees, many=True)
            return Response(
                {"temple_trustees": templeTrusteeSerializer.data}, status=200
            )
        except Exception as e:
            return Response({"error": "error"}, status=200)


# End of code - Ashlekh on 11-02-2024
# Reason - For getting temple trustee details

# Added by - Om Shrivastava on 12-02-24
# Reason - API to apply crud operation on Doantion request and get donation type data


class DonationTypeView(APIView):
    def get(self, request):
        try:
            donationType = DonationType.objects.all().order_by("-id")
            # Addition by Om Shrivastava on 30-03-24
            # Reason : Need to set is active functionality 
            donation_type_name = donationType.filter(is_active=True)
            donationTyperializer = DonationTypeSerailizer(donation_type_name, many=True)
            # End of addition by Om Shrivastava on 30-03-24
            # Reason : Need to set is active functionality 
            paymentDetails = PaymentDetails.objects.first()
            paymentDetailsSerializer = PaymentDetailsSerializer(paymentDetails)

            return Response(
                {
                    "donation_type": donationTyperializer.data,
                    "payment_details": paymentDetailsSerializer.data,
                },
                status=200,
            )
        except Exception as e:
            return Response({"error": "error"}, status=200)


class DonationRequestView(APIView):
    def post(self, request):
        donationRequestSerializer = DonationRequestSerailizer(data=request.data)
        try:
            if donationRequestSerializer.is_valid(raise_exception=True):
                donationRequest = donationRequestSerializer.save()

                # Added by - Ashlekh on 26-09-2024
                # Reason - To create order and payment session id in cash free
                name = donationRequestSerializer.data["name"]
                mobile_number = donationRequestSerializer.data["contact_number"]
                amount = donationRequestSerializer.data["amount"]
                userOrderId = "order_" + str(uuid.uuid4())
                cashfree_payment_session_id = None
                cashfree_order_id = None
                Cashfree.XClientId = os.getenv("CASHFREE_CLIENT_ID")
                Cashfree.XClientSecret = os.getenv("CASHFREE_CLIENT_SECRET")
                
                Cashfree.XEnvironment = settings.CASHFREE_ENVIRONMENT
                x_api_version = settings.CASHFREE_X_API_VERSION
                customerDetails = CustomerDetails(customer_id=str(mobile_number), customer_phone=mobile_number,customer_name="donation_customer")
                orderMeta = OrderMeta(return_url=f"{settings.CASHFREE_RETURN_URL}/donation-status-loader?order_id={userOrderId}",)
                # orderMeta = OrderMeta(return_url=f"https://www.cashfree.com/devstudio/preview/pg/web/checkout?order_id={userOrderId}",)
                # createOrderRequest = CreateOrderRequest(order_amount=amount, order_currency="INR", customer_details=customerDetails, order_meta=orderMeta,order_note="donation")
                createOrderRequest = CreateOrderRequest(order_amount=amount, order_currency="INR", customer_details=customerDetails, order_meta=orderMeta)
                try:
                    api_response = Cashfree().PGCreateOrder(x_api_version, createOrderRequest, None, None)
                    cashfree_order_id = api_response.data.order_id
                    cashfree_payment_session_id = api_response.data.payment_session_id
                    donationRequest.cashfree_order_id = cashfree_order_id
                    donationRequest.cashfree_payment_session_id = cashfree_payment_session_id
                    donationRequest.user_order_id = userOrderId
                    donationRequest.save()

                    
                except Exception as e:
                    print("Error in Cashfree order creation",e)
                    return Response({"error": "Please try again"}, status=200)
                # End of code - Ashlekh on 26-09-2024
                # Reason - To create order id and payment session id in cash free
                return Response(
                    {
                        "message": constants.get(
                            "DONATION_REQUEST_SAVED_SUCCESSFULLY_TEXT"
                        ),
                        # Addition by Om Shrivastava on 24-02-24
                        # Reason : Need to get the donation data, after saving data
                        "donation_request_details": donationRequestSerializer.data,
                        #  End of Addition by Om Shrivastava on 24-02-24
                        # Reason : Need to get the donation data, after saving data
                        # Added by - Ashlek on 26-09-2024
                        # Reason - To send cash free order id and payment session id
                        "order_id": cashfree_order_id,
                        "payment_session_id": cashfree_payment_session_id,
                        # End of code - Ashlekh on 26-09-2024
                        # Reason - To send cash free order id and payment session id
                    },
                    status=200,
                )
            # End of code - Ashlekh on 28-09-2024
            # Reason - To create order and payment session id in cash free 
        except Exception as e:
            print("Error in DonationRequest",e)
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


# End of code addition by - Om Shrivastava on 12-02-24
# Reason - API to apply crud operation on Doantion request



# Added by - Ashlekh on 19-02-2024
# Reason - API to reset jyot number
class JyotNumberResetAPIView(APIView):
    def post(self, request, *args, **kwargs):
        jyot_id = request.POST.get("id")
        if jyot_id:
            try:
                jyot = Jyot.objects.get(id=jyot_id)
                jyot.jyot_number = 1
                jyot.save()
                return redirect("/admin/")
            except Exception as e:
                return Response({"error": "error"}, status=200)
        else:
            return Response({"error": "error"}, status=200)


# End of code - Ashlekh on 19-02-2024
# Reason - API to reset jyot number


# Addition by Om Shrivastava on 29-02-24
# Reason : According to jyot data show jyot request
class JyotDetailsView(APIView):
    def get(self, request):
        try:
            jyot = Jyot.objects.all().order_by("id")
            # Modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from jyot report section, show all jyot
            # jyot_name = jyot.filter(is_active=True)
            # jyotSerializer = JyotSerializer(jyot_name, many=True)
            jyotSerializer = JyotSerializer(jyot, many=True)
            # End of modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from jyot report section, show all jyot

            return Response(
                {
                    "jyot": jyotSerializer.data if jyotSerializer.data else None,
                },
                status=200,
            )
        except Exception as ee:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


import datetime
from django.utils.timezone import datetime


class FilteredJyotRequestView(APIView):
    def get(self, request, jyotId):
        try:
            jyotFilteredData = JyotRequest.objects.filter(jyot=jyotId)
            jyotFilteredDataSerializer = JyotRequestSerializer(
                jyotFilteredData, many=True
            )

            return Response(
                {"jyot_filtered_request": jyotFilteredDataSerializer.data},
                status=200,
            )
        except Exception as ee:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)

    def post(self, request):
        # paginationDetails=request.data['paginationDetails']
        # columnToSort=request.data['columnToSort']
        # columnSortingOrder=request.data['columnSortingOrder']
        # currentPage=paginationDetails['currentPage']
        # listPerPage=paginationDetails['listPerPage']
        paymentStatus = request.data["paymentStatus"]
        # orderStatus=request.data['orderStatus']
        quickSelect = request.data["quickSelect"]
        jyotId = request.data["jyotId"]

        jyotList = JyotRequest.objects.filter(jyot=jyotId).order_by("-id")
        # jyotList = JyotRequest.objects.none().filter()

        # if columnToSort == "":
        #     jyotList = Order.objects.all()

        if quickSelect["today"] == True:
            todayDate = datetime.today().date()
            jyotList = jyotList.filter(date__gte=todayDate)

        if quickSelect["week"] == True:
            today = datetime.today().date()
            weekDay = today.weekday()
            startOfTheWeek = today - timedelta(days=weekDay)
            jyotList = jyotList.filter(date__gte=startOfTheWeek)

        if quickSelect["month"] == True:
            jyotList = jyotList.filter(date__month=datetime.now().month)
        if quickSelect["year"] == True:
            jyotList = jyotList.filter(date__year=datetime.now().year)

        # if request.data['startDate'] :
        #     jyotList = JyotRequest.objects.filter(date__gte=request.data['startDate'],date__lt=request.data['endDate'])
        # else :
        #     jyotList = Order.objects.all()
        # print("====================",jyotList)

        # if columnToSort == "order_id" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('order_id')
        # elif columnToSort == "order_id" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-order_id')
        # elif columnToSort == "table_number" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('table_number')
        # elif columnToSort == "table_number" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-table_number')
        # elif columnToSort == "date" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('date')
        # elif columnToSort == "date" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-date')
        # elif columnToSort == "subtotal" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('sub_total')
        # elif columnToSort == "subtotal" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-sub_total')
        # elif columnToSort == "discount" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('discount_rupees')
        # elif columnToSort == "discount" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-discount_rupees')
        # elif columnToSort == "loyalty" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('loyality_point_price')
        # elif columnToSort == "loyalty" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-loyality_point_price')
        # elif columnToSort == "total" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('total')
        # elif columnToSort == "total" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-total')
        # elif columnToSort == "cgst" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('cgst')
        # elif columnToSort == "cgst" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-cgst')
        # elif columnToSort == "sgst" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('sgst')
        # elif columnToSort == "sgst" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-sgst')
        # elif columnToSort == "final_amount" and columnSortingOrder=="ascending":
        #     jyotList = jyotList.order_by('final_amount')
        # elif columnToSort == "final_amount" and columnSortingOrder=="descending":
        #     jyotList = jyotList.order_by('-final_amount')

        # placedOrder = []
        # confirmOrder = []
        # cookedOrder = []
        # servedOrder = []
        # cancelledOrder = []

        jyotPaymentList = []

        pendingData = []
        completedData = []
        cancelledData = []

        # if paymentStatus['pending'] == False and paymentStatus['completed'] == True :
        #    jyotPaymentList= jyotList.filter(payment_status = "कंप्लीटेड")
        # elif paymentStatus['pending'] == True and paymentStatus['completed'] == False :
        #     jyotPaymentList = jyotList.filter(payment_status = "पेंडिंग")
        # else :
        #     jyotPaymentList = jyotList

        if paymentStatus["pending"] == True:
            pendingData = jyotList.filter(payment_status="पेंडिंग")

        if paymentStatus["completed"] == True:
            completedData = jyotList.filter(payment_status="कंप्लीटेड")
        # Modification and addition by Om Shrivastava on 12-03-24
        # Reason : Need to remove cancelled status add only failed status
        # if paymentStatus['cancelled'] == True:
        #     cancelledData = jyotList.filter(payment_status = "कैंसल्ड")
        if paymentStatus["failed"] == True:
            cancelledData = jyotList.filter(payment_status="फेल्ड")
            # End of Modification and addition by Om Shrivastava on 12-03-24
        # Reason : Need to remove cancelled status add only failed status

        # jyotPaymentList = pendingData + completedData + cancelledData
        from itertools import chain

        jyotPaymentList = list(chain(pendingData, completedData, cancelledData))

        # if orderStatus['placed'] == True :
        #     placedOrder = jyotPaymentList.filter(order_status = "Placed")

        # if orderStatus['confirm'] == True :
        #     confirmOrder = jyotPaymentList.filter(order_status = "Confirm")

        # if orderStatus['cooked'] == True :
        #     cookedOrder = jyotPaymentList.filter(order_status = "Cooked")

        # if orderStatus['served'] == True :
        #     servedOrder = jyotPaymentList.filter(order_status = "Served")

        # if orderStatus['cancelled'] == True :
        #     cancelledOrder = jyotPaymentList.filter(order_status = "Cancelled")

        # orderStatusList=Order.objects.none()

        # if len(placedOrder):
        #     orderStatusList=orderStatusList | placedOrder
        # if len(confirmOrder):
        #     orderStatusList=orderStatusList | confirmOrder
        # if len(cookedOrder):
        #     orderStatusList=orderStatusList | cookedOrder
        # if len(servedOrder):
        #     orderStatusList=orderStatusList | servedOrder
        # if len(cancelledOrder):
        #     orderStatusList=orderStatusList | cancelledOrder

        # if  (orderStatus['placed'] | orderStatus['confirm']
        #                                 | orderStatus['cooked'] | orderStatus['served']
        #                                 | orderStatus['cancelled']):
        #    pass
        # else:
        #    orderStatusList=jyotPaymentList

        jyotFilteredData = jyotPaymentList
        # orderListSerializer = OrderSerializer(filteredOrderList, many=True)
        filteredJyotData = JyotRequestSerializer(jyotFilteredData, many=True)

        return Response(
            {
                "msg": "success",
                # "orderList":orderListSerializer.data,
                # "orderListCount":orderListCount,
                "filteredJyotData": filteredJyotData.data,
            }
        )


# End of addition by Om Shrivastava on 29-02-24
# Reason : According to jyot data show jyot request


# Addition by Om Shrivastava on 07-03-24
# Reason : Need to create filter API for Donation Request
class DonationTypeAllView(APIView):
    def get(self, request):
        try:
            donation_type = DonationType.objects.all().order_by("id")
            # Modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from donation report section, show all donation
            # donation_type_name = donation_type.filter(is_active=True)
            # donationTypeSerailizer = DonationTypeSerailizer(
            #     donation_type_name, many=True
            # )

            donationTypeSerailizer = DonationTypeSerailizer(donation_type, many=True)
            # End of modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from jyot report section, show all donation
            return Response(
                {
                    "donation_type": (
                        donationTypeSerailizer.data
                        if donationTypeSerailizer.data
                        else None
                    ),
                },
                status=200,
            )
        except Exception as ee:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)


class FilteredDonationRequestView(APIView):
    def get(self, request):
        try:
            donation_type = DonationType.objects.all().order_by("id")
            # Modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from donation report section, show all donation
            # donation_type_name = donation_type.filter(is_active=True)
            # donationTypeSerailizer = DonationTypeSerailizer(
            #     donation_type_name, many=True
            # )
            donationTypeSerailizer = DonationTypeSerailizer(donation_type, many=True)
            # End of modification and addition by Om Shrivastava on 01-04-24
            # Reason : Remove the is active data from donation report section, show all donation

            return Response(
                {
                    "donation_type": (
                        donationTypeSerailizer.data
                        if donationTypeSerailizer.data
                        else None
                    ),
                },
                status=200,
            )
        except Exception as ee:
            return Response({"error": constants.get("TRY_AGAIN_TEXT")}, status=200)

    def post(self, request):
        paymentStatus = request.data["paymentStatus"]
        quickSelect = request.data["quickSelect"]
        donationId = request.data["donationId"]

        donationList = DonationRequest.objects.filter(
            donation_type=donationId
        ).order_by("-id")

        if quickSelect["today"] == True:
            todayDate = datetime.today().date()
            donationList = donationList.filter(created_at__gte=todayDate)

        if quickSelect["week"] == True:
            today = datetime.today().date()
            weekDay = today.weekday()
            startOfTheWeek = today - timedelta(days=weekDay)
            donationList = donationList.filter(created_at__gte=startOfTheWeek)

        if quickSelect["month"] == True:
            donationList = donationList.filter(created_at__month=datetime.now().month)

        if quickSelect["year"] == True:
            donationList = donationList.filter(created_at__year=datetime.now().year)

        donationPaymentList = []
        # Added by - Ashlekh on 01-04-2024
        # Reason - To add dict for pending completed and failed payment status
        pendingData = []
        completedData = []
        failedData = []
        # End of code - Ashlekh on 01-04-2024
        # Reason - To add dict for pending completed and failed payment status

        # Code changed by - Ashlekh on 01-04-2024
        # Reason - To add pending completed and failed status
        # if paymentStatus["pending"] == False and paymentStatus["completed"] == True:
        #     donationPaymentList = donationList.filter(payment_status="कंप्लीटेड")
        # elif paymentStatus["pending"] == True and paymentStatus["completed"] == False:
        #     donationPaymentList = donationList.filter(payment_status="पेंडिंग")
        # else:
        #     donationPaymentList = donationList
        if paymentStatus["pending"] == True:
            pendingData = donationList.filter(payment_status="पेंडिंग")
        if paymentStatus["completed"] == True:
            completedData = donationList.filter(payment_status="कंप्लीटेड")
        if paymentStatus["failed"] == True:
            failedData = donationList.filter(payment_status="फेल्ड")
        
        from itertools import chain

        donationPaymentList = list(chain(pendingData, completedData, failedData))
        # End of code - Ashlekh on 01-04-2024
        # Reason - To add pending completed and failed status
        donationFilteredData = donationPaymentList
        filteredJyotData = DonationRequestSerailizer(donationFilteredData, many=True)

        return Response(
            {"msg": "success", "filteredDonationData": filteredJyotData.data}
        )


# End of addition by Om Shrivastava on 07-03-24
# Reason : Need to create filter API for Donation Request
    
# Added by - Om Shrivastava on 26-03-24
# Reason - Added API class for Donation receipt
class DonationReceiptView(APIView):
    def get(self, request, donationRequestId):
        try:
            donationRequest = DonationRequest.objects.get(id=donationRequestId)
            donationReceiptSerializer = DonationRequestSerailizer(donationRequest)
            return Response(
                {
                    "donation_receipt": donationReceiptSerializer.data,
                },
                status=200,
            )
        except Exception as e:
            return Response(
                {
                    "error": constants.get("JYOT_RECEIPT_NOT_FOUND"),
                },
                status=404,
            )

# End of addition by - Om Shrivastava on 26-03-24
# Reason - Added API class for Donation receipt

# Added by - Ashlekh on 29-03-2024
# Reason - To have API for donation receipt history
class DonationReceiptHistoryView(APIView):
    def get(self, request, mobileNumber):
        try:
            donationReceiptHistory = DonationRequest.objects.filter(
                contact_number=mobileNumber
            ).order_by("-id")
            donationReceiptHistorySerializer = DonationRequestSerailizer(
                donationReceiptHistory, many=True
            )
            if not donationReceiptHistorySerializer.data:
                return Response(
                    {"message": constants.get("JYOT_RECEIPT_HISTORY_NOT_FOUND")},
                    status=200,
                )
            else:
                return Response(
                    {"donation_receipt_history": donationReceiptHistorySerializer.data},
                    status=200,
                )
        except Exception as e:
            return Response(
                {"error": "Not Found"},
                status=404,
            )


# End of code - Ashlekh on 29-03-2024
# Reason - To have API for donation receipt history

# Added by - Ashlekh on 16-09-2024
# Reason - To have API class for Cancellation and Refund
class CancellationAndRefundView(APIView):
    def get(self, request):
        websiteContent = WebsiteContents.objects.first()
        try:
            websiteContentSerializer = WebsiteContentSerializer(websiteContent)
            return Response(
                {
                    "website_content": (
                        websiteContentSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            return Response({'error': "Unexpected error occurred"}, status=500)
# End of code - Ashlekh on 16-09-2024
# Reason - To have API for Cancellation and Refund

# Added by - Ashlekh on 16-09-2024
# Reason - To have API for ShippingDelivery
class ShippingDeliveryView(APIView):
    def get(self, request):
        websiteContent = WebsiteContents.objects.first()
        try:
            websiteContentSerializer = WebsiteContentSerializer(websiteContent)
            return Response(
                {
                    "website_content": (
                        websiteContentSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            return Response({'error': "Unexpected error occurred"}, status=500)
# End of code - Ashlekh on 16-09-2024
# Reason - To have API for ShippingDelivery