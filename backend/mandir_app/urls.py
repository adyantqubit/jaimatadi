from django.urls import path, include
from .views import *
from .api.api_razorpay import TransactionAPIView,RazorpayOrderAPIView, payment_callback, payment_confirmation

# Added by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
urlpatterns = [
    path("get_all_details/", AllDetailsView.as_view()),
    path("post_contact_us_request/", ContactUsRequestView.as_view()),
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting contact details
    path("get_contact_us_details/", ContactUsDetailsView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting contact details
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting gallery contents
    path("get_gallery_contents/", GalleryView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting gallery contents
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting about us details
    path("get_about_us_details/", AboutUsDetailsView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting about us details
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting privacy policy details
    path("get_privacy_policy_details/", PrivacyPolicyView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting privacy policy details
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting terms and conditions details
    path("get_terms_and_conditions_details/", TermsAndConditionsView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting terms and conditions details
    # Added by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting details of god
    path("get_details_of_god/<detailId>", DetailsOfGodView.as_view()),
    # End of code addition by - Ashish Dewangan on 20-01-2024
    # Reason - Added url for getting details of god
    # Added by - Ashish Dewangan on 27-01-2024
    # Reason - Added url to get jyot details
    path("get_jyot_details/", JyotView.as_view()),
    # End of code addition by - Ashish Dewangan on 27-01-2024
    # Reason - Added url to get jyot details
    # Added by - Ashish Dewangan on 27-01-2024
    # Reason - Added url to post jyot request
    path("post_jyot_request/", JyotView.as_view()),
    # End of code addition by - Ashish Dewangan on 27-01-2024
    # Reason - Added url to post jyot request
    # Added by - Ashish Dewangan on 27-01-2024
    # Reason - Added url for getting details of jyot receipt
    path("get_jyot_receipt/<jyotRequestId>", JyotReceiptView.as_view()),
    # End of code addition by - Ashish Dewangan on 27-01-2024
    # Reason - Added url for getting details of jyot receipt
    # Added by - Ashlekh on 29-01-2024
    # Reason - url for getting details of jyot history
    path("jyot_receipt_history/<mobileNumber>", JyotReceiptHistoryView.as_view()),
    # End of code addition by - Ashlekh on 29-01-2024
    # Reason - url for getting details of jyot history
     # Addition by - Om Shrivastava on 31-01-2024
    # Reason - url for post the email subscription functionality
    path("post_email_request/", EmailRequestView.as_view()),
    # Addition by - Om Shrivastava on 31-01-2024
    # Reason - url for post the email subscription functionality
    # Added by - Ashlekh on 02-02-2024
    # Reason - For whatsapp details
    path("whatsapp_details_request/", WhatsAppDetailsView.as_view()),
    # End of code addition by - Ashlekh on 02-02-2024
    # Reason - For whatsapp details
    # Added by - Ashlekh on 11-02-2024
    # Reason - For temple trustee details
    path("temple_trustee_details/", TempleTrusteeView.as_view()),
    # End of code by - Ashlekh on 11-02-2024
    # Reason - For temple trustee details
    # Added by - Om Shrivastava on 14-02-24
    # Reason - For Donation type
    path("get_donation_type/", DonationTypeView.as_view()),
    # End of code by - Om Shrivastava on 14-02-24
    # Reason - For Donation type
    # Added by - Om Shrivastava on 12-02-2024
    # Reason - For donation request details
    path("donation_request/", DonationRequestView.as_view()),
    # End of code addition by - Om Shrivastava on 12-02-2024
    # Reason - For donation request details
    # Added by - Ashlekh on 19-02-2024
    # Reason - To reset jyot number
    path("jyot_reset/", JyotNumberResetAPIView.as_view()),
    # End of code - Ashlekh on 19-02-2024
    # Reason - To reset jyot number

    # Addition by Om Shrivastava on 23-02-24
    # Reason : Need to add the url for the donation 
    path("order/create/", 
        RazorpayOrderAPIView.as_view(), 
        name="razorpay-create-order-api"
    ),
    # Added by - Ashlekh on 02-03-2024
    # Reason - To save donation transaction
    path("save-transaction/",TransactionAPIView.as_view()),
    # End of code - Ashlekh on 02-03-2024
    # Reason - To save donation transaction
    path("verify-transaction/", 
        # TransactionAPIView.as_view(), 
        payment_callback,
        name="razorpay-complete-order-api"
    ),
    # End of addition by Om Shrivastava on 23-02-24
    # Reason : Need to add the url for the donation 
	# Added by - Om Shrivastava on 29-02-24
    # Reason - Added url to get all jyotdata and also filtered jyot request details 
    path("get_jyot/", JyotDetailsView.as_view()),
    path("get_filtered_jyot_details/<jyotId>", FilteredJyotRequestView.as_view()),

    path("post_filtered_jyot_details/", FilteredJyotRequestView.as_view()),

    # End of code addition by - Om Shrivastava on 29-02-24
    # Reason - Added url to get filtered jyot request details
	
	# Added by - Om Shrivastava on 29-02-24
    # Reason - Added url to get all jyotdata and also filtered jyot request details 
    path("get_donation_type_details/", DonationTypeAllView.as_view()),
    path("post_filtered_donation_details/", FilteredDonationRequestView.as_view()),
    # End of code addition by - Om Shrivastava on 29-02-24
    # Reason - Added url to get filtered jyot request details
    # Added by - Om Shrivastava on 26-03-24
    # Reason - Added url for getting details of donation receipt
    path("get_donation_receipt/<donationRequestId>", DonationReceiptView.as_view()),
    # End of code addition by - Om Shrivastava on 26-03-24
    # Reason - Added url for getting details of donation receipt
    # Added by - Ashlekh on 29-03-2024
    # Reason - url to get details of donation receipt history
    path("donation_receipt_history/<mobileNumber>", DonationReceiptHistoryView.as_view()),
    # End of code - Ashlekh on 29-03-2024
    # Reason - url to get details of donation receipt history
    # Added by - Ashlekh on 16-09-2024
    # Reason - URL to get details for cancellation and refund
    path("cancellation_and_refund/", CancellationAndRefundView.as_view()),
    # End of code - Ashlekh on 16-09-2024
    # Reason - URL to get details for cancellation and refund
    # Added by - Ashlekh on 16-09-2024
    # Reason - URL to get details for shipping delivery
    path("shipping_delivery/", ShippingDeliveryView.as_view()),
    # End of code - Ashlekh on 16-09-2024
    # Reason - URL to get details for shipping delivery
    # Added by - Ashlekh on 26-09-2024
    # Reason - To add webhook url (donation & jyot)
    path("webhook-response/", webhook_payment_status, name=""),
    #   path("verify-jyot-payment-status/", jyot_payment_status, name=""),
    # End of code - Ashlekh on 26-09-2024
    # Reason - To add webhook url (donation & jyot)
    path("donation-payment-status/<order_id>", CashfreeDonationOrderView.as_view()),
    # Added by - Ashlekh on 29-09-2024
    # Reason - To post user order id
    path("jyot-webhook/", jyot_payment_status, name=""),
    path("jyot-order-status/<order_id>", CashfreeJyotOrderView.as_view()),
    # End of code - Ashlekh on 29-09-2024
    # Reason - To post user order id
    # Added by - Ashlekh on 30-09-2024
    # Reason - To add url (when user drop payment)
    path("cancel-donation-request/",CancelDonationRequest.as_view()),
    path("cancel-jyot-request/",CancelJyotRequest.as_view()),
    # End of code - Ashlekh on 30-09-2024
    # Reason - To add url (when user drop payment)
]
# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
