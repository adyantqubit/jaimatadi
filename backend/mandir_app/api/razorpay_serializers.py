from rest_framework import serializers
from ..models import DonationTransaction,DonationRequest, JyotTransaction


# class RazorpayOrderSerializer(serializers.Serializer):
#     amount = serializers.IntegerField()
#     currency = serializers.CharField()

class RazorpayOrderSerializer(serializers.Serializer):
    currency = serializers.CharField()
    amount = serializers.IntegerField()

    # class Meta:
    #     model = DonationRequest
    #     fields = ["name", "donation_type", "gender", "contact_number","email","address","amount","comment","currency"]


class TranscationModelSerializer(serializers.ModelSerializer):

    class Meta:
        # Code changed by - Ashlekh on 03-03-2024
        # Reason - To change name from Transaction to DonationTransaction
        # model = Transaction
        model = DonationTransaction
        # End of code - Ashlekh on 03-03-2024
        # Reason - To change name from Transaction to DonationTransaction
        # fields = ["payment_id", "order_id", "signature", "amount"]
        fields = ["payment_id", "order_id", "signature", "amount", "payment_status"]

# Added by - Ashlekh on 03-03-2024
# Reason - To serialize Jyot Transaction
class JyotTransactionModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = JyotTransaction
        fields = ["payment_id", "order_id", "signature", "amount", "payment_status"]
        # fields = "__all__"

# End of code - Ashlekh on 03-03-2024
# Reason - To serialize Jyot Transaction