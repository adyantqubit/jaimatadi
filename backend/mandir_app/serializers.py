from .models import *
from rest_framework import serializers


# Added by - Ashish Dewangan on 11-01-2024
# Reason - To serialize website content
class WebsiteContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = WebsiteContents
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To serialize website content


# Added by - Ashish Dewangan on 11-01-2024
# Reason - To serialize social links
class SocialLinksSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLinks
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To serialize social links


# Added by - Ashish Dewangan on 11-01-2024
# Reason - To serialize email subscription data
class EmailSubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailSubscription
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To serialize email subscription data


# Added by - Ashish Dewangan on 12-01-2024
# Reason - To serialize details of gods table's data
class DetailsOfGodsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DetailsOfGods
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 12-01-2024
# Reason - To serialize details of gods table's data


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To serialize gellery images
class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To serialize gallery images


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To serialize gellery videos
class GalleryVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryVideo
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To serialize gallery videos


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To serialize live videos
class LiveVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiveVideo
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To serialize live videos


# Added by - Ashlekh on 14-01-2024
# Reason - To serialize cover photos
class CoverPhotosSerializer(serializers.ModelSerializer):
    class Meta:
        model = CoverPhotos
        fields = "__all__"


# End of code addition by - Ashlekh on 14-01-2024
# Reason - To serialize cover photos


# Added by - Ashlekh on 17-01-2024
# Reason - To serialize Home Page photos
class HomePagePhotosSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePagePhotos
        fields = "__all__"


# End of code addition by - Ashlekh on 17-01-2024
# Reason - To serialize Home Page photos


# Added by - Ashlekh on 17-01-2024
# Reason - To serialize Mandir members
class MandirMembersSerializer(serializers.ModelSerializer):
    class Meta:
        model = MandirMembers
        fields = "__all__"


# End of code addition by - Ashlekh on 17-01-2024
# Reason - To serializer Mandir members


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To serialize contact us details
class ContactUsDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactUsDetails
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To serialize contact us details


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To serialize contact us request
class ContactUsRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactUsRequest
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To serialize contact us request

# Commented by - Ashlekh on 22-02-2024
# Reason - Instead of parv jyot will come
# Added by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Parv
# class ParvSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Parv
#         fields = "__all__"
# End of comment - Ashlekh on 22-02-2024
# Reason - Instead of parv jyot will come


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Parv


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Jyot Type
class JyotTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = JyotType
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Jyot type


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Jyot request
class JyotRequestSerializer(serializers.ModelSerializer):
    # Addition by Om Shrivastava on 30-01-24
    # Reason : get the parv and kalash type name
    # Code changed by - Ashlekh on 22-02-2024
    # Reason - to get jyot instead of parv
    # parv_name = serializers.CharField(source='parv.name',allow_null=True,required=False)
    jyot_name = serializers.CharField(source='jyot.name',allow_null=True,required=False)
    # End of code - Ashlekh on 22-02-2024
    # Reason - To get jyot instead of parv
    jyot_kalash_type = serializers.CharField(source='jyot_type.name',allow_null=True,required=False)
    # End of addition by Om Shrivastava on 30-01-24
    # Reason : get the parv and kalash type name
    class Meta:
        model = JyotRequest
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To serialize Jyot request


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To serialize payment details
class PaymentDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentDetails
        fields = "__all__"


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To serialize payment details


# Added by - Ashish Dewangan on 27-01-2024
# Reason - To serialize Jyot receipt
class JyotReceiptSerializer(serializers.ModelSerializer):
    # Code changed by - Ashlekh on 22-02-2024
    # Reason - For using jyot instead of parv
    # parv_value = serializers.CharField(source="parv")
    jyot_value = serializers.CharField(source="jyot")
    # End of code - Ashlekh on 22-02-2024
    # Reason - For using jyot instead of parv
    jyot_type_value = serializers.CharField(source="jyot_type")

    class Meta:
        model = JyotRequest
        fields = [
            # Added by - Ashlekh on 30-01-2024
            "id",
            # End of code addition by - Ashlekh on 30-01-2024
            "jyot_number",
            "receipt_number",
            # Code changed - Ashlekh on 22-02-2024
            # Reason - To use jyot, instead of parv
            # "parv",
            # "parv_value",
            "jyot",
            "jyot_value",
            # End of code - Ashlekh on 22-02-2024
            # Reason - To use jyot, instead of parv
            "jyot_type",
            "jyot_type_value",
            "name",
            "dob",
            "gender",
            "address",
            "contact_number",
            # Commented by - Ashlekh on 30-01-2024
            #"date",
            # End of comment by - Ashlekh on 30-01-2024
            "amount",
            "payment_status",
            # Added by - Ashish Dewangan on 10-03-2024
            # Reason - to send jyot starting and end date to receipt page
            "fromDate",
            "endDate",
            # End of code addition by - Ashish Dewangan on 10-03-2024
            # Reason - to send jyot starting and end date to receipt page
            # Added by - Ashlekh on 30-09-2024
            # Reason - To serializer payment failure reason
            "payment_failure_reason",
            # End of code - Ashlekh on 30-09-2024
            # Reason - To serialize payment failure reason
        ]


# End of code addition by - Ashish Dewangan on 27-01-2024
# Reason - To serialize Jyot receipt

# Added by - Ashlekh on 11-02-2024
# Reason - For serializing temple trustee
class TempleTrusteeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TempleTrustee
        fields = '__all__'
# End of code - Ashlekh on 11-02-2024
# Reason - For serializing temple trustee

# Added by - Om Shrivastava on 12-02-24
# Reason - To serialize Donation type and donation serailizer
class DonationTypeSerailizer(serializers.ModelSerializer):
    class Meta:
        model = DonationType
        fields = "__all__"

class DonationRequestSerailizer(serializers.ModelSerializer):
    donation_type_name = serializers.CharField(source='donation_type.donation_type',allow_null=True,required=False)

    class Meta:
        model = DonationRequest
        fields = "__all__"

# End of code addition by - Om Shrivastava on 12-02-24
# Reason - To serialize Donation type and donation serailizer
        
# Added by - Ashlekh on 22-02-2024
# Reason - To serialize Jyot
class JyotSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jyot
        # fields = "__all__"
        fields = ["id", "name", "amount", "display_year", "fromDate", "endDate", "jyot_number", "last_date" ]      
# End of code - Ashlekh on 22-02-2024
# Reason - To serialize Jyot