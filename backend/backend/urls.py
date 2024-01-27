from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Added by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("mandir_app.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To specify url for api
