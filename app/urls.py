from django.urls import path
from .views import home,addEmployee,getEmployee

urlpatterns=[
    path('',home),
    path('addEmployee/',addEmployee),
    path('getEmployee/',getEmployee)
]