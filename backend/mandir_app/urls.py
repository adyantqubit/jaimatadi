
from django.urls import path,include
from .views import *

# Added by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
urlpatterns = [
    path('get_all_details/',AllDetailsView.as_view()),
    path('post_contact_us_request/',ContactUsRequestView.as_view())
]
# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
