from rest_framework import serializers
from ..models import Transaction,DonationRequest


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
        model = Transaction
        fields = ["payment_id", "order_id", "signature", "amount"]
