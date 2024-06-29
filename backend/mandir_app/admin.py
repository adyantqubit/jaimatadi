from django.contrib import admin
from django.http.request import HttpRequest
from .models import *
from django.template.defaultfilters import truncatechars
from django.utils.html import strip_tags, format_html
from django.utils.safestring import mark_safe
from django.conf import settings
from django.contrib.admin import AdminSite


# Added by - Ashish Dewangan on 11-01-2024
# Reason - To register and design admin page for WebsiteContents table
def banner_text(self):
    return truncatechars(mark_safe(strip_tags(value=self.banner_text)), 50)


def privacy_policy(self):
    return truncatechars(mark_safe(strip_tags(value=self.privacy_policy)), 50)


def terms_and_conditions(self):
    return truncatechars(mark_safe(strip_tags(value=self.terms_and_conditions)), 50)


@admin.register(WebsiteContents)
class WebsiteContentAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        banner_text,
        privacy_policy,
        terms_and_conditions,
        "header_logo",
    )
    list_display_links = ("action",)

    def has_add_permission(self, request):
        return not WebsiteContents.objects.exists()
    
    # Addition by Om Shrivastava on 30-03-24
    # Reason : Need to remove background image field from the list 
    def get_form(self, request, obj, **kwargs):
        form = super(WebsiteContentAdmin, self).get_form(request, obj, **kwargs)
        field = form.base_fields['background_image']
        field.widget = field.hidden_widget()
        return form    
    # End of addition by Om Shrivastava on 30-03-24
    # Reason : Need to remove this field from the list 


    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
            # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/websitecontents/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To register and design admin page for WebsiteContents table


# Added by - Ashish Dewangan on 11-01-2024
# Reason - To register and design admin page for social links table
@admin.register(SocialLinks)
class SocialLinksAdmin(admin.ModelAdmin):
    list_display = ("action", "name", "logo", "link")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    # Addition by Om Shrivastava on 22-01-24
    # Reason : Restrict the link when its greater than 5
    def has_add_permission(self, request):
        # Modification and addition by Om Shrivastava on 31-01-24
        # Reason : Need to fix the total number of footer data
        # return not SocialLinks.objects.count() >= 5
        return not SocialLinks.objects.count() >= 3

    # Modification and addition by Om Shrivastava on 31-01-24
    # Reason : Need to fix the total number of footer data

    # End of Addition by Om Shrivastava on 22-01-24
    # Reason : Restrict the link when its greater than 5
    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/sociallinks/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 11-01-2024
# Reason - To register and design admin page for social links table


# Added by - Ashish Dewangan on 12-01-2024
# Reason - To register and design admin page for details about gods table
def description(self):
    return truncatechars(mark_safe(strip_tags(value=self.description)), 50)


@admin.register(DetailsOfGods)
class DetailsOfGodsAdmin(admin.ModelAdmin):
    list_display = ("action", "name", "image", description)
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/detailsofgods/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 12-01-2024
# Reason - To register and design admin page for details about gods table


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for gallery images table
@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        "image",
    )
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/galleryimage/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for gallery images table


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for gallery videos table
@admin.register(GalleryVideo)
class GalleryVideoAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        "video",
    )
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/galleryvideo/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for gallery videos table


# Added by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for live video table
@admin.register(LiveVideo)
class LiveVideoAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        "video",
    )
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/livevideo/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

    def has_add_permission(self, request: HttpRequest) -> bool:
        return not LiveVideo.objects.exists()


# End of code addition by - Ashish Dewangan on 13-01-2024
# Reason - To register and design admin page for live video table


# Added by - Ashlekh on  14-01-2024
# Reason - To register and design admin page for cover photos
@admin.register(CoverPhotos)
class CoverPhotosAdmin(admin.ModelAdmin):
    list_display = ("action", "photo")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
            # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/coverphotos/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashlekh on 14-01-2024
# Reason - To register and design admin page for cover photos


# Added by - Ashlekh on 17-01-20244
@admin.register(HomePagePhotos)
class HomePagePhotosAdmin(admin.ModelAdmin):
    list_display = ("action", "photo")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/homepagephotos/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# Added by - Ashish Dewangan on 02-02-2024
# Reason - To allow only 30 characters to be displayed on
def image(self):
    return truncatechars(mark_safe(strip_tags(value=self.image)), 30)


# End of code addition by - Ashish Dewangan on 02-02-2024
# Reason - To allow only 30 characters to be displayed on
@admin.register(MandirMembers)
class MandirMembersAdmin(admin.ModelAdmin):
    list_display = ("action", "name", image, "description")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/mandirmembers/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashlekh on 17-01-2024


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To register and design admin page for contact us details table
def email(self):
    return truncatechars(mark_safe(strip_tags(value=self.email)), 30)


def address(self):
    return truncatechars(mark_safe(strip_tags(value=self.address)), 30)


@admin.register(ContactUsDetails)
class ContactUsDetailsAdmin(admin.ModelAdmin):
    list_display = ("action", "contact_number1", email, address)
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/contactusdetails/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

    def has_add_permission(self, request: HttpRequest) -> bool:
        return not ContactUsDetails.objects.exists()


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To register and design admin page for contact us details table


# Added by - Ashish Dewangan on 15-01-2024
# Reason - To register and design admin page for contact us request table
def name(self):
    return truncatechars(mark_safe(strip_tags(value=self.name)), 30)


def query(self):
    return truncatechars(mark_safe(strip_tags(value=self.query)), 30)


@admin.register(ContactUsRequest)
class ContactUsRequestAdmin(admin.ModelAdmin):
    list_display = ("action", name, "contact_number", query)
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/contactusrequest/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

    def has_add_permission(self, request: HttpRequest) -> bool:
        return False

    def has_change_permission(self, request: HttpRequest, obj: None = ...) -> bool:
        return False


# End of code addition by - Ashish Dewangan on 15-01-2024
# Reason - To register and design admin page for contact us request table


# Added by - Ashish Dewangan on 24-01-2024
# Reason - To register and design admin page for parv table
def name(self):
    return truncatechars(mark_safe(strip_tags(value=self.name)), 30)

# Commented by - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come
# @admin.register(Parv)
# class ParvAdmin(admin.ModelAdmin):
#     list_display = (
#         "action",
#         name,
#         # Commented by Om Shrivastava on 28-01-24
#         # Reason : Do not show this field
#         # "amount",
#         # End of Commented by Om Shrivastava on 28-01-24
#         # Reason : Do not show this field
#         # Addition by Om Shrivastava on 28-01-24
#         # Reason : Need to display this field
#         "fromDate",
#         "endDate",
#         # End of Addition by Om Shrivastava on 28-01-24
#         # Reason : Need to display this field
#         "is_selected",
#     )
#     list_display_links = ("action",)

#     def __init__(self, model, admin_site):
#         self.request = None
#         super().__init__(model, admin_site)

#     def get_queryset(self, request):
#         self.request = request
#         return super().get_queryset(request)

#     def action(self, obj):
#         return format_html(
#             "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
#             + settings.HTTP_METHOD
#             + self.request.get_host()
#             + "/admin/mandir_app/parv/"
#             + str(obj.id)
#             + "/change/'>View Details</a>"
#         )

#     action.allow_tags = True


# End of code addition by - Ashish Dewangan on 24-01-2024
# Reason - To register and design admin page for parv

# End of comment - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come


# Added by - Ashish Dewangan on 24-01-2024
# Reason - To register and design admin page for jyot type
def name(self):
    return truncatechars(mark_safe(strip_tags(value=self.name)), 30)


@admin.register(JyotType)
class JyotTypeAdmin(admin.ModelAdmin):
    list_display = ("action", name, "amount")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/jyottype/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

    # End of code addition by - Ashish Dewangan on 24-01-2024
    # Reason - To register and design admin page - jyot type

    # Addition by Om Shrivastava on 22-01-24
    # Reason : Restrict the link when its greater than 5
    def has_add_permission(self, request):
        return not JyotType.objects.count() >= 5


# End of Addition by Om Shrivastava on 22-01-24
# Reason : Restrict the link when its greater than 5


# Added by - Ashish Dewangan on 24-01-2024
# Reason - To register and design admin page for jyot request
def name(self):
    return truncatechars(mark_safe(strip_tags(value=self.name)), 20)

# Commented by - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come
# def parv(self):
#     return truncatechars(mark_safe(strip_tags(value=self.parv)), 20)
# def jyot(self):
#      return truncatechars(mark_safe(strip_tags(value=self.jyot.name)), 20)
# End of comment - Ashlekh on 22-02-2024
# Reason - Instead of parv, jyot will come


def jyot_type(self):
    return truncatechars(mark_safe(strip_tags(value=self.jyot_type)), 20)


@admin.register(JyotRequest)
class JyotRequestAdmin(admin.ModelAdmin):
    list_display = (
        # Added by - Ashlekh on 14-02-2024
        "get_serial_number",
        # End of code - Ashlekh on 14-02-2024
        "action",
        "receipt_number",
        "jyot_number",
        "jyot",
        name,
        # Code commented by - Ashlekh on 22-02-2024
        # Reason - Instead of parv, jyot will come
        # parv,
        # jyot,
        # End of comment - Ashlekh on 22-02-2024
        # Reason - Instead of parv, jyot will come
        jyot_type,
        "contact_number",
        "amount",
        "payment_status",
        # Commented by Om Shrivastava on 28-01-24
        # Reason : Need to remove this field
        # Uncommented by - Ashlekh on 30-03-2024
        # Reason - Need to display date field
        "date",
        # Uncommented by - Ashlekh on 30-03-2024
        # Reason - Need to display date field
        # Commented by Om Shrivastava on 28-01-24
        # Reason : Need to remove this field
    )
    list_display_links = ("action",)
    readonly_fields = (
        "receipt_number",
        "jyot_number",
        # Added by - Ashish Dewangan on 31-01-2024
        # Reason - To make these fields read only
        "amount",
        "fromDate",
        "endDate",
        "date"
        # End of addition by - Ashish Dewangan on 31-01-2024
        # Reason - To make these fields read only
    )

    # Added by - Ashish Dewangan on 02-02-2024
    # Reason - To Add pagination for this table
    list_per_page = 10

    # End of code addition by - Ashish Dewangan on 02-02-2024
    # Reason - To Add pagination for this table
    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/jyotrequest/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )
    
    # Added by Om Shrivastava on 11-02-24
    # Reason - to design the form
    def get_form(self, request, obj=None, **kwargs):
        form = super(JyotRequestAdmin, self).get_form(request, obj, **kwargs)
        form.base_fields['dob'].widget.attrs['style'] = 'width: 5em;height:1.5em;resize:none'
        return form
    # End of addition by by Om Shrivastava on 11-02-24
    # Reason - to design form 

    action.allow_tags = True

    # def has_add_permission(self, request: HttpRequest) -> bool:
    #     return False

    def has_delete_permission(self, request: HttpRequest, obj: None = ...) -> bool:
        return False
    
    # Added by - Ashlekh on 14-02-2024
    # Reason - To get serial number
    def get_serial_number(self, obj):
        page_number = int(self.request.GET.get('page', 1))
        queryset = self.get_queryset(self.request).order_by('-id')
        index = list(queryset).index(obj) + 1
        items_per_page = self.list_per_page
        new_index = (page_number - 1) * items_per_page + index
        return new_index

    get_serial_number.short_description = "Serial Number"
    # End of code - Ashlekh on 14-02-2024
    # Reason - To get serial number

# End of code addition by - Ashish Dewangan on 24-01-2024
# Reason - To register and design admin page - jyot request


# Added by - Ashish Dewangan on 25-01-2024
# Reason - To register and design admin page for payment details
def name(self):
    return truncatechars(mark_safe(strip_tags(value=self.name)), 30)


@admin.register(PaymentDetails)
class PaymentDetailsAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        name,
        "contact_number",
        "scanner_image"
        # Addition by Om Shrivastava on 28-01-24
        # Reason : Need to display this field
        ,
        "bank_name",
        # End of Addition by Om Shrivastava on 28-01-24
        # Reason : Need to display this field
    )
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/paymentdetails/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To register and design admin page for payment details

# Commented by - Ashlekh on 01-04-2024
# Reason - SiteConfiguration is not required
# Added by - Ashish Dewangan on 25-01-2024
# Reason - To register and design admin page for site configurations


# @admin.register(SiteConfiguration)
# class SiteConfigurationAdmin(admin.ModelAdmin):
#     list_display = ("action", "jyot_number")
#     list_display_links = ("action",)
#     readonly_fields = ("jyot_number",)

#     def has_add_permission(self, request):
#         return not SiteConfiguration.objects.exists()

#     def __init__(self, model, admin_site):
#         self.request = None
#         super().__init__(model, admin_site)

#     def get_queryset(self, request):
#         self.request = request
#         return super().get_queryset(request)

#     def action(self, obj):
#         return format_html(
#             "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
#             + settings.HTTP_METHOD
#             + self.request.get_host()
#             + "/admin/mandir_app/siteconfiguration/"
#             + str(obj.id)
#             + "/change/'>View Details</a>"
#         )

#     action.allow_tags = True


# End of code addition by - Ashish Dewangan on 25-01-2024
# Reason - To register and design admin page for site configurations
# End of comment - Ashlekh on 01-04-2024
# Reason - SiteConfiguration is not required


# Added by - Om Shrivastava on 31-01-24
# Reason :To register and design admin page for email subscription
@admin.register(EmailSubscription)
class EmailSubscriptionAdmin(admin.ModelAdmin):
    list_display = ("action", "email", "is_active")
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
            # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/emailsubscription/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of addition by - Om Shrivastava on 31-01-24
# Reason :To register and design admin page for email subscription

# Added by - Ashlekh on 11-02-2024
# Reason - To register and design admin page for temple trustee
def description(self):
    return truncatechars(mark_safe(strip_tags(value=self.description)), 50)

@admin.register(TempleTrustee)
class TempleTrusteeAdmin(admin.ModelAdmin):
    # Code changed by - Ashlekh on 17-02-2024
    # Reason - To display name & designation
    # list_display = ("action", description)
    list_display = ("action", "name", "designation")
    # End of code - Ashlekh on 17-02-2024
    # Reason - To display name & designation
    # list_display = ("id","action",)
    list_display_links = ("action",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
            # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/templetrustee/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

    def has_add_permission(self, request):
        return True
# End of code - Ashlekh on 11-02-2024
# Reason - To register and design admin page for temple trustee
   
# Added by - Om Shrivastava on 12-02-24
# Reason :To register and design admin page for Jyot request
@admin.register(DonationType)
class DonationTypeAdmin(admin.ModelAdmin):
    list_display = ("donation_type",)
    list_display_links = ("donation_type",)

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/donation_type/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True

@admin.register(DonationRequest)
class DonationRequestAdmin(admin.ModelAdmin):
    list_display = (
        "get_serial_number",
        "name",
        # Added by - Ashlekh on 30-03-2024
        # Reason - To display receipt number of donation
        "receipt_number",
        # Addition by Om Shrivastava on 29-06-2024
        # Reason : Set the doantion number in list display 
        "donation_number",
        # End of addition by Om Shrivastava on 29-06-2024
        # Reason : Set the doantion number in list display
        # End of code - Ashlekh on 30-03-2024
        # Reason - To display receipt number of donation
        "donation_type",
        "contact_number",
        "email",
        # Commented by - Ashlekh on 30-03-2024
        # Reason - No need to display address
        # "address",
        # End of comment - Ashlekh on 30-03-2024
        # Reason - No need to display address
        "amount",
        "payment_status",
        # Added by - Ashlekh on 30-03-2024
        # Reason - To display created date of donation
        "created_at",
        # End of code - Ashlekh on 30-03-2024
        # Reason - To display created date of donation 
        )
    list_display_links = ("name",)
    readonly_fields = (
        "created_at",
    )

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)
    
    def get_serial_number(self, obj):
        page_number = int(self.request.GET.get('page', 1))
        queryset = self.get_queryset(self.request).order_by('-id')
        index = list(queryset).index(obj) + 1
        items_per_page = self.list_per_page
        new_index = (page_number - 1) * items_per_page + index
        return new_index

    get_serial_number.short_description = "Serial Number"

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/donation_type_request/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True


# End of addition by - Om Shrivastava on 12-02-24
# Reason :To register and design admin page for Jyot request

# Added by - Ashlekh on 17-02-2024
# Reason - For designing & registering admin page for jyot table
@admin.register(Jyot)
class JyotAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        "name",
        "amount",
        # Code commented by - Ashlekh on 04-03-2024
        # Reason - No need to display display_year
        # "display_year",
        # End of comment - Ashlekh on 04-03-2024
        # Reason - No need to display display_year
        "fromDate",
        "endDate",
        # Commented by - Ashlekh on 26-02-2024
        # Reason - No need to display jyot number
        # "jyot_number",
        # End of comment - Ashlekh on 26-02-2024
        # Reason - No need to display jyot number
        # Code commented - Ashlekh on 04-03-2024
        # Reason - No need to display last_date
        # "last_date",
        # End of comment - Ashlekh on 04-03-2024
        # Reason - No need to display last_date
    )
    list_display_links = ("action",)
    # Commented by - Ashlekh on 26-02-2024
    # Reason - No need to display jyot number
    # readonly_fields = ("jyot_number",)
    # End of comment - Ashlekh on 26-02-2024
    # Reason - No need to display jyot number

    def __init__(self, model, admin_site):
        self.request = None
        super().__init__(model, admin_site)

    def get_queryset(self, request):
        self.request = request
        return super().get_queryset(request)

    def action(self, obj):
        return format_html(
            "<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"
             # Modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            # + settings.HTTP_METHOD
            + settings.SITE_URL
            # End of modification and addition by Om Shrivastava on 29-06-2024
            # Reason : Add the site url path 
            + self.request.get_host()
            + "/admin/mandir_app/jyot/"
            + str(obj.id)
            + "/change/'>View Details</a>"
        )

    action.allow_tags = True
# End of code - Ashlekh on 17-02-2024
# Reason - For designing & registering admin page for jyot table
    