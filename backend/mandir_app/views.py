from django.shortcuts import render
from rest_framework.views import APIView
from .models import *
from .serializers import *
from rest_framework.response import Response
# Create your views here.

# Added by - Ashish Dewangan on 11-01-2024
# Reason - API to get details of all pages on frontend
class AllDetailsView(APIView):

    def get(self,request):

        websiteContent = WebsiteContents.objects.all()
        websiteConentsSerializer = WebsiteContentSerializer(websiteContent,many=True)
        socialLinks = SocialLinks.objects.all()
        socialLinksSerializer = SocialLinksSerializer(socialLinks,many=True)

        # Added by - Ashish Dewangan on 12-01-2024
        # Reason - To send details of gods data to frontend
        detailsOfGods = DetailsOfGods.objects.all()
        detailsOfGodsSerializer = DetailsOfGodsSerializer(detailsOfGods,many=True)
        # End of code addition by - Ashish Dewangan on 12-01-2024
        # Reason - To send details of gods data to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery images to frontend
        galleryImages = GalleryImage.objects.all()
        galleryImageSerializer = GalleryImageSerializer(galleryImages,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery images to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery videos to frontend
        galleryVideos = GalleryVideo.objects.all().order_by("id")
        galleryvideoSerializer = GalleryVideoSerializer(galleryVideos,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send gallery videos to frontend

        # Added by - Ashish Dewangan on 13-01-2024
        # Reason - To send live video link to frontend
        liveVideo = LiveVideo.objects.all()
        liveVideoSerializer = LiveVideoSerializer(liveVideo,many=True)
        # End of code addition by - Ashish Dewangan on 13-01-2024
        # Reason - To send live video link to frontend

        return Response({
            'website_contents': websiteConentsSerializer.data[0] if websiteConentsSerializer.data else None,
            'social_links': socialLinksSerializer.data,
            # Added by - Ashish Dewangan on 12-01-2024
            # Reason - To send details of gods data to frontend
            'details_of_gods' : detailsOfGodsSerializer.data,
            # End of code addition by - Ashish Dewangan on 12-01-2024
            # Reason - To send details of gods data to frontend

            # Added by - Ashish Dewangan on 13-01-2024
            # Reason - To send gallery images to frontend
            'gallery_images' : galleryImageSerializer.data,
            # End of code addition by - Ashish Dewangan on 13-01-2024
            # Reason - To send gallery images to frontend

            # Added by - Ashish Dewangan on 13-01-2024
            # Reason - To send gallery images to frontend
            'gallery_videos' : galleryvideoSerializer.data,
            # End of code addition by - Ashish Dewangan on 13-01-2024
            # Reason - To send gallery images to frontend

            # Added by - Ashish Dewangan on 13-01-2024
            # Reason - To send live video link to frontend
            'live_video': liveVideoSerializer.data[0] if liveVideoSerializer.data else None,
            # Added by - Ashish Dewangan on 13-01-2024
            # Reason - To send live video link to frontend

            }, status=200)
# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - API to get details of all pages on frontend    
