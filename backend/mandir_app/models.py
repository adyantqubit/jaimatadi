from django.db import models
from ckeditor.fields import RichTextField

# Create your models here.


# Added by - Ashlekh on 11-01-2024
# Reason - To have model for website contents
class WebsiteContents(models.Model):
    header_logo = models.ImageField(upload_to='Images/',blank=True,null=True)
    privacy_policy = RichTextField()
    terms_and_conditions = RichTextField()
    banner_text = models.CharField(max_length=25,blank=True,null=True)
    # Added by - Ashish Dewangan on 12-01-2024
    # Reason - Column to store about us details
    about_us = RichTextField(null=True,blank=True)
    # End of code addition by - Ashish Dewangan on 12-01-2024
    # Reason - Column to store about us details
# End of code addition by - Ashlekh on 11-01-2024
# Reason - To have model for website contents
    
# Added by - Ashlekh on 11-01-2024
# Reason - To have model for social links
class SocialLinks(models.Model):
    logo=models.ImageField(upload_to='Images/SocialLinks', max_length=200,blank=True,null=True)
    name=models.CharField(max_length=50, blank=True, null=True)
    link= models.CharField(max_length=255,blank=True,null=True)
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
    name=models.CharField(max_length=50, blank=True, null=True)
    image=models.ImageField(upload_to='Images/Gods/', max_length=200,blank=True,null=True)
    description=RichTextField(blank=True,null=True)
# End of code addition by - Ashish Dewangan on 12-01-2024
# Reason - To have model for storing details of gods    

# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery images  
class GalleryImage(models.Model):
    image=models.ImageField(upload_to='Images/GalleryImages/', max_length=200,blank=True,null=True)
# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery images  

# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery videos  
class GalleryVideo(models.Model):
    video=models.CharField(max_length=500)
# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing gallery videos       

# Added by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing live video  
class LiveVideo(models.Model):
    video=models.CharField(max_length=500)
# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To have model for storing live video