from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Employees

# Create your views here.
def home(request):
    return render(request,"home.html")

@api_view(['GET'])
def getEmployee(request):
    data=Employees.objects.all().values()
    Dataafterprocess=[]
    for i in data:
        Dataafterprocess.append(i)
    return Response({"msg":"Fetched all emp","data":Dataafterprocess})

@api_view(['POST'])
def addEmployee(request):
    n=request.data.get("name")
    a=request.data.get("age")
    e=request.data.get("email")
    d=request.data.get("dept")
    Employees.objects.create(name=n,age=a,email=e,dept=d)

    return Response("emp added")


