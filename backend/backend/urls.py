from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView

# Added by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
urlpatterns = [
    # Added by - Ashlekh on 19-02-2024
    # Reason - To add route for jyot reset
    path('admin/jyot_reset/',TemplateView.as_view(template_name="admin/jyot_reset.html"),name="jyot_reset"),
    # End of code - Ashlekh on 19-02-2024
    # Reason - To add route for jyot reset
    path("admin/", admin.site.urls),
    path("api/", include("mandir_app.urls")),

    # path("razorpay/", include("mandir_app.api.urls"))

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
