from django.db import models
from ckeditor.fields import RichTextField

# Create your models here.


# Added by - Ashlekh on 11-01-2024
# Reason - To have model for website contents
class WebsiteContents(models.Model):
    header_logo = models.ImageField(upload_to="Images/", blank=True, null=True)
    privacy_policy = RichTextField()
    terms_and_conditions = RichTextField()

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
    home_content = RichTextField(null=True, blank=True, max_length=1800)
    # home_content = models.CharField(null=True,blank=True,max_length=)
    # End of modification and addition by Om Shrivastava on 24-01-24
    # Reason : Need to add the max length for the home content

    description = RichTextField(null=True, blank=True)
    # End of code addition by - Ashlekh on 17-01-2024
    # Reason - To add home content and description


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
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)


# End of code addition by - Ashlekh on 11-01-2024
# Reason - To have model for email subscription


# Added by - Ashish Dewangan on 12-01-2024
# Reason - To have model for storing details of gods
class DetailsOfGods(models.Model):
    name = models.CharField(max_length=50, blank=True, null=True)
    image = models.ImageField(
        upload_to="Images/Gods/", max_length=200, blank=True, null=True
    )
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
    name = models.CharField(max_length=50, blank=True, null=True)
    image = models.ImageField(upload_to="Images/MandirMembers/", blank=True, null=True)
    # description=RichTextField(blank=True,null=True)
    description = models.CharField(max_length=50, blank=True, null=True)


# End of code addition by - Ashlekh on 17-01-2024
# Reason - To have model for mandir members


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To have model for storing contact us details
class ContactUsDetails(models.Model):
    contact_number1 = models.CharField(max_length=10)
    contact_number2 = models.CharField(max_length=10, null=True, blank=True)
    email = models.CharField(max_length=320, null=True, blank=True)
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
