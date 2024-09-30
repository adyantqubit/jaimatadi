from collections.abc import Iterable
from typing import Any
from django.db import models,transaction
from ckeditor.fields import RichTextField
from django.db.models import Q
from datetime import datetime
from django.core.exceptions import ValidationError

# Create your models here.


# Added by - Ashlekh on 11-01-2024
# Reason - To have model for website contents
class WebsiteContents(models.Model):
    # Modification and addition by Om Shrivastava on 04-04-24
    # Reason : Make this field mandatory
    # header_logo = models.ImageField(upload_to="Images/", blank=True, null=True)
    header_logo = models.ImageField(upload_to="Images/",null=True)
    # End of modification and addition by Om Shrivastava on 04-04-24
    # Reason : Make this field mandatory
    # Code changed by - Ashlekh on 14-02-2024
    # Reason - To remove mandatory from privacy policy and terms & conditions
    # privacy_policy = RichTextField()
    # terms_and_conditions = RichTextField()
    privacy_policy = RichTextField(blank=True, null=True)
    terms_and_conditions = RichTextField(blank=True, null=True)
    # End of code - Ashlekh on 14-02-2024
    # Reason - To remove mandatory from privacy policy and terms & conditions

    # Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Need to remove max length
    # banner_text = models.CharField(max_length=25,blank=True,null=True)
    banner_text = models.TextField(null=True, blank=True)
    # End of modification and addition by Om Shrivastava on 22-01-24
    # Reason : Need to remove max length

    # Added by - Ashish Dewangan on 12-01-2024
    # Reason - Column to store about us details
    about_us = RichTextField(null=True, blank=True)
    # End of code addition by - Ashish Dewangan on 12-01-2024
    # Reason - Column to store about us details

    # Added by - Ashlekh on 14-01-2024
    # Reason - To add background Image
    background_image = models.ImageField(
        upload_to="Background_Image/", blank=True, null=True
    )
    # End of code addition by - Ashlekh on 14-01-2024
    # Reason - To add background Image
    # Added by - Ashlekh on 17-01-2024
    # Reason - To add home content and description

    # Modification and addition by Om Shrivastava on 24-01-24
    # Reason : Need to add the max length for the home content
    # Modification and addition by Om Shrivastava on 03-02-24
    # Reason : Need to add the max length for the home content
    # home_content = RichTextField(null=True, blank=True, max_length=1800)
    home_content = RichTextField(null=True, blank=True, max_length=1900)
    # End of modification and addition by Om Shrivastava on 03-02-24
    # Reason : Need to add the max length for the home content
    # Addition by Om Shrivastava on 14-02-24
    # Reason : Need to add the donation description data
    donation_description = RichTextField(null=True, blank=True, max_length=1900)
    # End of Addition by Om Shrivastava on 14-02-24
    # Reason : Need to add the donation description data
    # Addition by Om Shrivastava on 11-04-24
    # Reason : Need to add the donation description data
    jyot_description = RichTextField(null=True, blank=True, max_length=1900)
    # End of Addition by Om Shrivastava on 11-04-24
    # Reason : Need to add the donation description data
    # home_content = models.CharField(null=True,blank=True,max_length=)
    # End of modification and addition by Om Shrivastava on 24-01-24
    # Reason : Need to add the max length for the home content

    description = RichTextField(null=True, blank=True)

    # Added by - Ashish Dewangan on 24-01-2024
    # Reason - To allow jyot number assignment to jyot request table
    # Commented by - Ashish Dewangan on 25-01-2024
    # Reason - Moved this column to site configuration table
    # jyot_number = models.IntegerField(default=1)
    # End of comment by - Ashish Dewangan on 25-01-2024
    # Reason - Moved this column to site configuration table
    # End of code addition by - Ashish Dewangan on 24-01-2024
    # Reason - To allow jyot number assignment to jyot request table

    # End of code addition by - Ashlekh on 17-01-2024
    # Reason - To add home content and description

    # Added by - Ashlekh on 16-09-2024
    # Reason - To add Cancellation & Refund and Shipping & Delivery
    cancellation_and_refund = RichTextField(null=True, blank=True)
    shipping_delivery = RichTextField(null=True, blank=True)
    # End of code - Ashlekh on 16-09-2024
    # Reason - To add Cancellation & Refund and Shipping & Delivery


# End of code addition by - Ashlekh on 11-01-2024
# Reason - To have model for website contents


# Added by - Ashlekh on 11-01-2024
# Reason - To have model for social links
class SocialLinks(models.Model):
    # Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the mandatory field
    # logo=models.ImageField(upload_to='Images/SocialLinks', max_length=200,blank=True,null=True)
    logo = models.ImageField(upload_to="Images/SocialLinks", max_length=200, null=True)
    # End of modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the mandatory field
    name = models.CharField(max_length=50, blank=True, null=True)
    # Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the mandatory field
    # link= models.CharField(max_length=255,blank=True,null=True)
    link = models.CharField(max_length=255, null=True)
    # End of modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the mandatory field


# End of code addition by - Ashlekh on 11-01-2024
# Reason - To have model for Social Links


# Added by - Ashlekh on 11-01-2024
# Reason - To have model for email subscription
class EmailSubscription(models.Model):
    # Modification and addition by Om Shrivastava on 31-01-24
    # Reason : Need to remove the unique property
    # email = models.EmailField(unique=True)
    email = models.EmailField()
    # End of Modification and addition by Om Shrivastava on 31-01-24
    # Reason : Need to remove the unique property

    is_active = models.BooleanField(default=True)


# End of code addition by - Ashlekh on 11-01-2024
# Reason - To have model for email subscription


# Added by - Ashish Dewangan on 12-01-2024
# Reason - To have model for storing details of gods
class DetailsOfGods(models.Model):
    # Modified by - Ashish Dewangan on 02-02-2024
    # Reason - To make name and image field mandatory
    # name = models.CharField(max_length=50, blank=True, null=True)
    # image = models.ImageField(
    #     upload_to="Images/Gods/", max_length=200, blank=True, null=True
    # )
    # Code changed by - Ashlekh on 02-02-2024
    # name = models.CharField(max_length=50)
    # Code changed by - Ashlekh on 23-02-2024
    # Reason - To decrease max length
    # name = models.CharField(max_length=35)
    name = models.CharField(max_length=30)
    # End of code - Ashlekh on 23-02-2024
    # Reason - To decrease max length
    # End of code changed by - Ashlekh on 02-02-2024
    image = models.ImageField(upload_to="Images/Gods/", max_length=200)
    # End of modification by - Ashish Dewangan on 02-02-2024
    # Reason - To make name and image field mandatory
    description = RichTextField(blank=True, null=True)


# End of code addition by - Ashish Dewangan on 12-01-2024
# Reason - To have model for storing details of gods


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery images
class GalleryImage(models.Model):
    image = models.ImageField(upload_to="Images/GalleryImages/", max_length=200)


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery images


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery videos
class GalleryVideo(models.Model):
    video = models.CharField(max_length=500)


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery videos


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing live video
class LiveVideo(models.Model):
    video = models.CharField(max_length=500)


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing live video


# Added by - Ashlekh on 14-01-2024
# Reason - To have model for cover images
class CoverPhotos(models.Model):
    # Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the image blank photo
    # photo = models.ImageField(upload_to='Images/CoverPhotos/',blank=True,null=True)
    photo = models.ImageField(upload_to="Images/CoverPhotos/", null=True)
    # End of Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the image blank photo

    # Addition by Om Shrivastava on 06-04-24
    # Reason : Need to change the model name
    class Meta:
        verbose_name_plural = 'Banner Photo'
    # End of Addition by Om Shrivastava on 06-04-24
    # Reason : Need to change the model name

# End of code addition by - Ashlekh on 14-01-2024
# Reason - To have model for cover images


# Added by - Ashlekh on 17-01-2024
# Reason - To have model for Home page photos
class HomePagePhotos(models.Model):
    # Modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the image blank photo
    # photo = models.ImageField(upload_to='Images/HomePagePhotos/',blank=True,null=True)
    photo = models.ImageField(upload_to="Images/HomePagePhotos/", null=True)
    # End of modification and addition by Om Shrivastava on 22-01-24
    # Reason : Set the image blank photo


# End of code addition by - Ashlekh on 17-01-2024
# Reason - To have model for Home page photos


# Added by - Ashlekh on  17-01-2024
# Reason - To have model for mandir members
class MandirMembers(models.Model):
    # Modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set this field is mandatory and also fix the length 
    # name = models.CharField(max_length=50, blank=True, null=True)
    # Code changed by - Ashlekh on 03-02-2024
    # Reason - To increase max length
    # name = models.CharField(max_length=20, null=True)
    # Modification and addition by Om Shrivastava on 07-02-24
    # Reason : Need to set the max-length 
    # name = models.CharField(max_length=80, null=True)
    name = models.CharField(max_length=30, null=True)
    # End of modification and addition by Om Shrivastava on 07-02-24
    # Reason : Need to set the max-length 
    # End of code modification by - Ashlekh on 03-02-2024
    # Reason - To increase max length
    # End of Modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set this field is mandatory and also fix the length 
    # Modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set this field is mandatory
    # image = models.ImageField(upload_to="Images/MandirMembers/", blank=True, null=True)
    image = models.ImageField(upload_to="Images/MandirMembers/", null=True)
    # End of modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set set this field is mandatory
    # description=RichTextField(blank=True,null=True)
    # Modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set the maxlength only 20 characters
    # description = models.CharField(max_length=50, blank=True, null=True)
    # Code changed by - Ashlekh on 03-02-2024
    # Reason - To increase max length
    # description = models.CharField(max_length=30, blank=True, null=True)
    # Modification and addition by Om Shrivastava on 07-02-24
    # Reason : Need to set the max-length 
    # description = models.CharField(max_length=80, blank=True, null=True)
    description = models.CharField(max_length=50, blank=True, null=True)
    # End of Modification and addition by Om Shrivastava on 07-02-24
    # Reason : Need to set the max-length 

    # End of modification by - Ashlekh on 03-02-2024
    # Reason - To increase max length
    # End of modification and addition by Om Shrivastava on 02-02-24
    # Reason : Need to set the maxlength only 20 characters



# End of code addition by - Ashlekh on 17-01-2024
# Reason - To have model for mandir members


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To have model for storing contact us details
class ContactUsDetails(models.Model):
    # Added by - Ashlekh on 14-02-2024
    # Reason - To remove character from contact number when we save
    def validate_mobile_number(contact_number):
        if not contact_number.isdigit():
            raise ValidationError("Contact number can only contain numeric digits")
        elif len(contact_number) < 10:
            raise ValidationError("Contact number cannot be less than 10 digits")
    # End of code - Ashlekh on 14-02-2024
    # Reason - To remove character from contact number when we save
    # Code changed by - Ashlekh on 14-02-2024
    # Reason - To remove character from contact number when we save
    # contact_number1 = models.CharField(max_length=10)
    # contact_number2 = models.CharField(max_length=10, null=True, blank=True)
    contact_number1 = models.CharField(max_length=10, validators=[validate_mobile_number])
    contact_number2 = models.CharField(max_length=10, null=True, blank=True, validators=[validate_mobile_number])
    # End of code - Ashlekh on 14-02-2024
    # Reason - To remove character from contact number when we save
    email = models.EmailField(max_length=320, null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    google_map_link = models.CharField(max_length=500, null=True, blank=True)


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To have model for storing contact us details


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To have model for storing contact us request
class ContactUsRequest(models.Model):
    name = models.CharField(max_length=50)
    contact_number = models.CharField(max_length=10, null=True, blank=True)
    query = models.TextField(null=True, blank=True)


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To have model for storing contact us request


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To have model for storing configurations of site
class SiteConfiguration(models.Model):
    jyot_number = models.IntegerField(default=1)


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To have model for storing configurations of site


# Commented by - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come
# Added by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing parv details
# class Parv(models.Model):
#     name = models.CharField(max_length=50)
#     # Commented by Om Shrivastava on 28-01-24
#     # Reason : As per discussion with Preeti mam no need to add this field
#     # amount = models.DecimalField(max_digits=10, decimal_places=2)
#     # End of Commented by Om Shrivastava on 28-01-24
#     # Reason : As per discussion with Preeti mam no need to add this field
#     # Addition by Om Shrivastava on 28-01-24
#     # Reason : Need to add two date field
#     fromDate = models.DateTimeField(null=True)
#     endDate = models.DateTimeField(null=True)
#     # End of Addition by Om Shrivastava on 28-01-24
#     # Reason : Need to add two date field
#     is_selected = models.BooleanField(default=False)

#     def __str__(self) -> str:
#         return self.name

#     # Added by - Ashish Dewangan on 25-01-2024
#     # Reason - To send old value to save method
#     def __init__(self, *args, **kwargs):
#         super(Parv, self).__init__(*args, **kwargs)
#         self.old_is_selected = self.is_selected

#     # End of code addition by - Ashish Dewangan on 25-01-2024
#     # Reason - To send old value to save method

#     # Added by - Ashish Dewangan on 25-01-2024
#     # Reason - To make only one parv selectable and when a new parv is selected then reset jyot number counter
#     def save(self, *args, **kwargs):
#         if self.is_selected == True and self.old_is_selected == False:
#             Parv.objects.filter(is_selected=True and ~Q(id=self.id)).update(
#                 is_selected=False
#             )

#             siteConfiguration = SiteConfiguration.objects.first()
#             if siteConfiguration:
#                 siteConfiguration.jyot_number = 1
#                 siteConfiguration.save()
#             else:
#                 siteConfiguration = SiteConfiguration.objects.create(
#                     jyot_number=1,
#                 )

#         super(Parv, self).save(*args, **kwargs)

# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To make only one parv selectable and when a new parv is selected then reset jyot number counter
# End of comment by - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come


# End of code addition by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing parv details
# Added by - Ashlekh on 17-02-2024
# Reason - To have Jyot Models
class Jyot(models.Model):
    name = models.CharField(max_length=50)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    # Code changed by - Ashlekh on 26-02-2024
    # Reason - To remove mandatory from display year
    # display_year = models.DateTimeField(null=True)
    display_year = models.DateTimeField(blank=True,null=True)
    # End of code - Ashlekh on 26-02-2024
    # Reason - To remove mandatory from display year
    fromDate = models.DateTimeField(null=True)
    endDate = models.DateTimeField(null=True)
    jyot_number = models.IntegerField(default=1)
    # Code changed by - Ashlekh on 26-02-2024
    # Reason - To remove mandatory from last_date
    # last_date = models.DateTimeField(null=True)
    last_date = models.DateTimeField(blank=True,null=True)
    # End of code - Ashlekh on 26-02-2024
    # Reason - To remove mandatory from last_date
    is_active=models.BooleanField(default=True)


# Added by - Ashlekh on 24-02-2024
# Reason - In Jyot Request when we are selecting jyot then Jyot Object() was coming
# def __str__(self) -> str:
#     return f"Jyot {self.jyot_number}: {self.name}"
    def __str__(self) -> str:
        return self.name
# End of code - Ashlekh on 24-02-2024
# Reason - In Jyot Request when we are selecting jyot then Jyot Object() was coming


# End of code - Ashlekh on 17-02-2024
# Reason - To have Jyot Models


# Added by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing jyot type
class JyotType(models.Model):
    # Modification and addition by Om Shrivastav on 15-02-24
    # Reason : Need to increase the max field of jyot_type name
    # name = models.CharField(max_length=50)
    name = models.CharField(max_length=100)
    # End of modification and addition by Om Shrivastav on 15-02-24
    # Reason : Need to increase the max field of jyot_type name
    amount = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self) -> str:
        return self.name


# End of code addition by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing jyot type

# Added by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing jyot request
GENDER_CHOICES = (
    ("Male", "Male"),
    ("Female", "Female"),
    ("Others", "Others"),
)
PAYMENT_STATUS = (
    # Modification and addition by Om Shrivastava on 04-02-24
    # Reason : Need to change the english word to hindi word
    # ("Pending", "Pending"),
    # ("Completed", "Completed"),
    # ("Cancelled", "Cancelled"),
    ("पेंडिंग", "पेंडिंग"),
    ("कंप्लीटेड", "कंप्लीटेड"),
    # Commeted by Om Shrivastava on 12-03-24 
    # Reason : Need to comment this field 
    # ("कैंसल्ड", "कैंसल्ड"),
    # End of Commeted by Om Shrivastava on 12-03-24 
    # Reason : Need to comment this field 
    # Added by - Ashlekh on 09-03-2024
    # Reason - To add fail choice
    ("फेल्ड", "फेल्ड"),
    # End of code - Ashlekh on 09-03-2024
    # Reason - To add fail choice
    # End of modification and addition by Om Shrivastava on 04-02-24
    # Reason : Need to change the english word to hindi word
    # Added by - Ashlekh on 29-09-2024
    # Reason - To add cancelled option
    ("कैंसल्ड", "कैंसल्ड")
    # End of code - Ashlekh on 29-09-2024
    # Reason - To add cancelled option
)


class JyotRequest(models.Model):
    jyot_number = models.IntegerField(null=True, blank=True, default=None)
    receipt_number = models.CharField(max_length=50, null=True, blank=True)
    # Commented by - Ashlekh on 22-02-2024
    # Reason - Instead of parv, jyot will come
    # parv = models.ForeignKey(to=Parv, null=True, on_delete=models.SET_NULL)
    # End of comment by - Ashlekh on 22-02-2024
    # Reason - Instead of parv, jyot will come
    jyot_type = models.ForeignKey(to=JyotType, null=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=50)
    # Modification and addition by Om Shrivastava on 28-01-24
    # Reason : Change this field date to char
    # dob = models.DateTimeField()
    # dob = models.CharField(
    #     null=True,
    #     blank=True,
    #     verbose_name="Age",
    #     max_length=10,
    # )
    dob = models.TextField(
        null=True,
        blank=True,
        verbose_name="Age",
    )
    # End of Modification and addition by Om Shrivastava on 28-01-24
    # Reason : Change this field date to char
    # Modification and addition by Om Shrivastava on 28-01-24
    # Reason : Change this field date to char
    # gender = models.CharField(choices=GENDER_CHOICES, max_length=10)
    gender = models.CharField(
        max_length=10,
        null=True,
        blank=True,
    )
    # Modification and addition by Om Shrivastava on 28-01-24
    # Reason : Change this field date to char
    # Modification and addition by Om Shrivastava on 29-01-24
    # Reason : Need to remove mandatory this field
    # address = models.TextField()
    address = models.TextField(null=True, blank=True)
    # End of Modification and addition by Om Shrivastava on 29-01-24
    # Reason : Need to remove mandatory this field

    contact_number = models.CharField(max_length=10)
    # Commented by Om Shrivastava on 29-01-24
    # Reason : No need to show this field
    # date = models.DateTimeField()
    # End of commented by Om Shrivastava on 29-01-24
    # Reason : No need to show this field
    amount = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    # Addition by Om Shrivastava on 28-01-24
    # Reason : Need to add two date field
    fromDate = models.DateTimeField(null=True, blank=True)
    endDate = models.DateTimeField(null=True, blank=True)
    # End of Addition by Om Shrivastava on 28-01-24
    # Reason : Need to add two date field
    payment_status = models.CharField(
        # Modification and addition by Om Shrivastava on 04-02-24
        # Reason :
        # max_length=10, choices=PAYMENT_STATUS, default="Pending"
        max_length=10,
        choices=PAYMENT_STATUS,
        default="पेंडिंग",
    )
    # Added by - Ashlekh on 21-02-2024
    # Reason - To add payment mode
    jyot = models.ForeignKey(to=Jyot, null=True, on_delete=models.SET_NULL)
    # payment_mode = models.CharField(max_length=20, choices=PAYMENT_MODE_CHOICES, default='cash')
    # End of code - Ashlekh on 21-02-2024
    # Reason - To add payment mode
    # Addition by Om Shrivastava on 01-03-24
    # Reason : Need to add the date field
    date = models.DateTimeField(auto_now_add=True,verbose_name='Date & Time')
    # End of Addition by Om Shrivastava on 01-03-24
    # Reason : Need to add the date field
    # Added by - Ashlekh on 09-03-2024
    # Reason - To add order_id in jyot request
    order_id = models.CharField(max_length=255, null=True,blank = True)
    # End of code - Ashlekh on 09-03-2024
    # Reason - To add order_id in jyot request
    # Added by - Ashlekh on 29-09-2024
    # Reason - To store cashfree order_id payment_session_id
    cashfree_order_id = models.TextField( null=True, blank=True)
    user_order_id = models.CharField(max_length=255, null=True,blank = True)
    cashfree_payment_session_id = models.TextField(null=True, blank=True)
    # End of code - Ashlekh on 29-09-2024
    # Reason - To store cashfree order_id payment_session_id
    # Added by - Ashlekh on 29-09-2024
    # Reason - To add payment failure reason field
    payment_failure_reason = models.TextField(null=True, blank=True)
    # End of code - Ashlekh on 29-09-2024
    # Reason - To add payment failure reason field

    def save(self, *args, **kwargs):
        # Added by - Ashish Dewangan on 31-01-2024
        # Reason - To save amount of jyot type and dates of parv automatically
        # Code changed by - Ashlekh on 22-02-2024
        # Reason - Amount fromDate EndDate Now will come from Jyot (not parv)
        # self.amount = self.jyot_type.amount
        # self.fromDate = self.parv.fromDate
        # self.endDate = self.parv.endDate
        self.amount = self.jyot_type.amount + self.jyot.amount
        self.fromDate = self.jyot.fromDate
        self.endDate = self.jyot.endDate
        # End of code - Ashlekh on 22-02-2024
        # Reason - Amount fromDate EndDate Now will come from Jyot (not parv)
        # End of addition by - Ashish Dewangan on 31-01-2024
        # Reason - To save amount of jyot type and dates of parv automatically
        # Addition by Om Shrivastava 04-02-24
        # Reason : Need to change the complete word english to hindi
        # if self.payment_status == "Completed" and self.jyot_number == None:
        # Code changed by - Ashlekh on 22-02-2024
        # Reason - To change flow of jyot ()
        # if self.payment_status == "कंप्लीटेड" and self.jyot_number == None:
        #     # End of addition by Om Shrivastava 04-02-24
        #     # Reason : Need to change the complete word english to hindi

        #     siteConfiguration = SiteConfiguration.objects.first()
        #     if siteConfiguration:
        #         self.jyot_number = siteConfiguration.jyot_number
        #         siteConfiguration.jyot_number = siteConfiguration.jyot_number + 1
        #         siteConfiguration.save()
        #     else:
        #         self.jyot_number = 1
        #         siteConfiguration = SiteConfiguration.objects.create(
        #             jyot_number=2,
        #         )
        if self.payment_status == "कंप्लीटेड" and self.jyot.id is not None:
            jyot = Jyot.objects.get(id=self.jyot_id)
            # jyot = Jyot.objects.get(id=self.jyot_id).first()
            if self.jyot_number is None:
                self.jyot_number = jyot.jyot_number
                jyot.jyot_number += 1
                jyot.save()

        # End of code - Ashlekh on 22-02-2024
        # Reason - To change flow of jyot
        # Added by - Ashish Dewangan on 27-01-2024
        # Reason - To generate recipt number if it is not generated
        if self.receipt_number == None:
            lastJyotRequest = JyotRequest.objects.last()

            number = 1

            if lastJyotRequest != None:
                lastReceiptNumber = lastJyotRequest.receipt_number
                number = int(lastReceiptNumber[6:])
                number = number + 1

            self.receipt_number = (
                str("{:02d}".format(datetime.now().month))
                + str(datetime.now().year)
                + str(number)
            )
        # End of code addition by - Ashish Dewangan on 27-01-2024
        # Reason - To generate recipt number if it is not generated

        super(JyotRequest, self).save(*args, **kwargs)


# End of code addition by - Ashish Dewangan on 24-01-2024
# Reason - To have model for storing jyot request


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To have model for storing payment details
class PaymentDetails(models.Model):
    scanner_image = models.ImageField(upload_to="Images/Scanner/")
    contact_number = models.CharField(max_length=10)
    name = models.CharField(max_length=50, blank=True, null=True)
    # Commented by Om Shrivastava on 28-01-24
    # Reason : As per discussiton with preeti mam no need to show the account number
    # account_number = models.CharField(max_length=18, blank=True, null=True)
    # End of commented by Om Shrivastava on 28-01-24
    # Reason : As per discussiton with preeti mam no need to show the account number
    bank_name = models.CharField(
        max_length=50,
        blank=True,
        null=True
        #  Addition by Om Shrivastava on 28-01-24
        #  Reason : Need to change the this field name
        ,
        verbose_name="UPI Id"
        #  End of Addition by Om Shrivastava on 28-01-24
        #  Reason : Need to change the this field name
    )


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To have model for storing payment details

# Added by - Ashlekh on 11-02-2024
# Reason - To have model for storing 
class TempleTrustee(models.Model):
    name = models.CharField(max_length=25, null=True)
    designation = models.CharField(max_length=50, blank=True, null=True)
    image = models.ImageField(upload_to="Images/TempleTrustee/", blank=True, null=True)
    description = RichTextField(blank=True,null=True)
# End of code - Ashlekh on 11-02-2024
# Reason - To have model for storing


# Added by - Om Shrivastava on 12-02-24
# Reason - To have model for storing Donation type and donation request
class DonationType(models.Model):
    # Modification and addition by Om Shrivastava on 17-02-24
    # Reason : Need to decrease the max field 
    # donation_type = models.CharField(max_length=255)
    donation_type = models.CharField(max_length=100)
    # End of modification and addition by Om Shrivastava on 17-02-24
    # Reason : Need to decrease the max field
    # Addition by Om Shrivastava on 07-03-24
    # Reason : Need to add the is active functionality
    is_active=models.BooleanField(default=True)
    # End of Addition by Om Shrivastava on 07-03-24
    # Reason : Need to add the is active functionality

    def __str__(self) -> str:
        return self.donation_type


# Added by - Om Shrivastava on 21-02-2024
# Reason - Crete payment mode and payment status for donation request
PAYMENT_MODE_CHOICES = (
    ("Cash", "Cash"),
    ("Online", "Online"),
)
PAYMENT_STATUS = (
    ("पेंडिंग", "पेंडिंग"),
    ("कंप्लीटेड", "कंप्लीटेड"),
    # Added by - Ashlekh on 06-03-2024
    # Reason - To add failed option
    ("फेल्ड", "फेल्ड"),
    # End of code - Ashlekh on 06-03-2024
    # Reason - To add failed option
    # Added by - Ashlekh on 28-09-2024
    # Reason - To add cancelled option
    ("कैंसल्ड", "कैंसल्ड")
    # End of code - Ashlekh on 28-09-2024
    # Reason - To add cancelled option
)
# End of addition by - Om Shrivastava on 21-02-2024
# Reason - Crete payment mode and payment status for donation request


class DonationRequest(models.Model):
    # Modification and addition by Om Shrivastava on 29-02-24
    # Reason : Need to increase maxlength 
    # name = models.CharField(max_length=50)
    name = models.CharField(max_length=255)
    # End of modification and addition by Om Shrivastava on 29-02-24
    # Reason : Need to increase maxlength 
    donation_type = models.ForeignKey( 
        to=DonationType, null=True, blank=True, on_delete=models.SET_NULL
    )
    gender = models.CharField(
        max_length=10,
        null=True,
        blank=True,
    )
    contact_number = models.CharField(max_length=10)
    email = models.EmailField(max_length=320, null=True, blank=True)
    address = models.TextField(null=True, blank=True)

    # amount = models.DecimalField(max_digits=12, decimal_places=2)
    amount = models.IntegerField(max_length=255)

    comment = models.TextField(null=True, blank=True)
    # Addition by Om Shrivastava on 21-02-24
    # Reason : Add payment id, transaction id details
    payment_id = models.CharField(max_length=255, null=True,blank = True)
    transaction_id = models.CharField(max_length=255, null=True,blank = True)
    order_id = models.CharField(max_length=255, null=True,blank = True)
    payment_mode = models.CharField(
        max_length=10,
        choices=PAYMENT_MODE_CHOICES,
        default="Online",
    )
    payment_status = models.CharField(
        max_length=10,
        choices=PAYMENT_STATUS,
        default="पेंडिंग",
    )

    # Addition by Om Shrivastava on 25-02-24
    # Reason : Need to generate the receipt number 
    receipt_number = models.CharField(max_length=50, null=True, blank=True)
    # End of Addition by Om Shrivastava on 25-02-24
    # Reason : Need to generate the receipt number 
    # Addition by Om Shrivastava on 29-06-2024
    # Reason : Add the donation number 
    donation_number = models.IntegerField(null=True, blank=True, default=None)
    # End of addition by Om Shrivastava on 29-06-2024
    # Reason : Add the donation number 
    # Addition by Om Shrivastava on 07-03-24
    # Reason : Need to add the date field
    created_at = models.DateTimeField(auto_now_add=True,verbose_name='Date & Time',null=True,blank=True)
    # End of Addition by Om Shrivastava on 07-03-24
    # Reason : Need to add the date field

    # Added by - Ashlekh on 27-09-2024
    # Reason - To store cashfree order_id payment_session_id
    cashfree_order_id = models.TextField( null=True, blank=True)
    user_order_id = models.CharField(max_length=255, null=True,blank = True)
    cashfree_payment_session_id = models.TextField(null=True, blank=True)
    # End of code - Ashlekh on 27-09-2024
    # Reason - To store cashfree order_id payment_session_id
    # Added by - Ashlekh on 29-09-2024
    # Reason - To store payment failure reason
    payment_failure_reason = models.TextField(null=True, blank=True)
    # End of code - Ashlekh on 29-09-2024
    # Reason - To store payment failure reason

    # End of addition by Om Shrivastava on 21-02-24
    # Reason : Add payment id, transaction id details

    def __str__(self) -> str:
        return self.name
    
    def save(self, *args, **kwargs):
        # Addition by Om Shrivastava on 29-06-2024
        # Reason : Add the donation number 
        if self.payment_status == "कंप्लीटेड" and self.donation_number is None:
            with transaction.atomic():
                # Lock the table to prevent race conditions.
                last_donation = DonationRequest.objects.filter(donation_number__isnull=False).order_by('-donation_number').first()
                if last_donation:
                    self.donation_number = last_donation.donation_number + 1
                else:
                    self.donation_number = 1
        # End of addition by Om Shrivastava on 29-06-2024
        # Reason : Add the donation number 

        if self.receipt_number == None:
            lastDonationRequest = DonationRequest.objects.last()

            number = 1

            if lastDonationRequest != None:
                lastReceiptNumber = lastDonationRequest.receipt_number
                number = int(lastReceiptNumber[7:])
                number = number + 1

            self.receipt_number = (
                str("D{:02d}".format(datetime.now().month))
                + str(datetime.now().year)
                + str(number)
            )
        # End of code addition by - Ashish Dewangan on 27-01-2024
        # Reason - To generate recipt number if it is not generated

        super(DonationRequest, self).save(*args, **kwargs)

# End of code addition by - Om Shrivastava on 12-02-24
# Reason - To have model for storing Donation type

# Code changed by - Ashlekh on 03-03-2024
# Reason - To change name from Transaction to DonationTransaction
# class Transaction(models.Model):
class DonationTransaction(models.Model):
# End of code - Ashlekh on 03-03-2024
# Reason - To change name from Transaction to DonationTransaction
    payment_id = models.CharField(max_length=200, verbose_name="Payment ID")
    order_id = models.CharField(max_length=200, verbose_name="Order ID")
    signature = models.CharField(max_length=500, verbose_name="Signature", blank=True, null=True)
    amount = models.IntegerField(verbose_name="Amount")
    payment_status = models.CharField(
        max_length=10,
        choices=PAYMENT_STATUS,
        default="पेंडिंग",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    # Added by - Ashlekh on 03-03-2024
    # Reason - For storing id of donation request
    donation_request_id = models.ForeignKey(to=DonationRequest, null=True, blank=True, on_delete=models.SET_NULL)

    def __str__(self):
        return str(self.id)

    def save(self, *args, **kwargs):
        if not self.pk and self.order_id:
            donation_request = DonationRequest.objects.get(order_id=self.order_id)
            if donation_request:
                self.donation_request_id = donation_request
        super().save(*args, **kwargs)
    # End of code - Ashlekh on 03-03-2024
    # Reason - For storing id of donation request

# Added by - Ashlekh on 03-03-2024
# Reason - To have model for JyotTransaction details 
class JyotTransaction(models.Model):
    payment_id = models.CharField(max_length=200, verbose_name="Payment ID")
    order_id = models.CharField(max_length=200, verbose_name="Order ID")
    signature = models.CharField(max_length=500, verbose_name="Signature", blank=True, null=True)
    amount = models.IntegerField(verbose_name="Amount")
    payment_status = models.CharField(max_length=10, choices=PAYMENT_STATUS, default="पेंडिंग")
    created_at = models.DateTimeField(auto_now_add=True)
    jyot_request_id = models.ForeignKey(to=JyotRequest, null=True, blank=True, on_delete=models.SET_NULL)

    def __str__(self):
        return str(self.id)

    def save(self, *args, **kwargs):
        if not self.pk and self.order_id:
            jyot_request = JyotRequest.objects.get(order_id=self.order_id)
            if jyot_request:
                self.jyot_request_id = jyot_request
        super().save(*args, **kwargs)        
# End of code - Ashlekh on 03-03-2024
# Reason - To have model for JyotTransaction details