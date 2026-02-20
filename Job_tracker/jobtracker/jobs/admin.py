from django.contrib import admin
from .models import Job


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('company_name', 'role', 'status', 'user', 'applied_date', 'updated_date')
    list_filter = ('status', 'applied_date', 'user')
    search_fields = ('company_name', 'role', 'user__username')
    readonly_fields = ('applied_date', 'updated_date')
    
    fieldsets = (
        ('Job Information', {
            'fields': ('user', 'company_name', 'role', 'status')
        }),
        ('Dates', {
            'fields': ('applied_date', 'updated_date'),
            'classes': ('collapse',)
        }),
    )
    
    def get_readonly_fields(self, request, obj=None):
        if obj:  # Editing an existing object
            return self.readonly_fields + ('user',)
        return self.readonly_fields
