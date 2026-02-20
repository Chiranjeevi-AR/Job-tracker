from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from .models import Job
from .forms import UserRegisterForm, UserLoginForm, JobForm


# Authentication Views
def register(request):
    if request.user.is_authenticated:
        return redirect('job_list')
    
    if request.method == 'POST':
        form = UserRegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('job_list')
    else:
        form = UserRegisterForm()
    
    return render(request, 'jobs/register.html', {'form': form})


def user_login(request):
    if request.user.is_authenticated:
        return redirect('job_list')
    
    if request.method == 'POST':
        form = UserLoginForm(request.POST)
        if form.is_valid():
            username = form.cleaned_data['username']
            password = form.cleaned_data['password']
            user = authenticate(request, username=username, password=password)
            
            if user is not None:
                login(request, user)
                return redirect('job_list')
            else:
                form.add_error(None, 'Invalid username or password')
    else:
        form = UserLoginForm()
    
    return render(request, 'jobs/login.html', {'form': form})


def user_logout(request):
    logout(request)
    return redirect('login')


# Job CRUD Views
@login_required(login_url='login')
def job_list(request):
    jobs = Job.objects.filter(user=request.user)
    
    # Filter by status
    status = request.GET.get('status')
    if status:
        jobs = jobs.filter(status=status)
    
    context = {
        'jobs': jobs,
        'status_filter': status,
        'status_choices': Job.STATUS_CHOICES,
    }
    return render(request, 'jobs/job_list.html', context)


@login_required(login_url='login')
def job_create(request):
    if request.method == 'POST':
        form = JobForm(request.POST)
        if form.is_valid():
            job = form.save(commit=False)
            job.user = request.user
            job.save()
            return redirect('job_list')
    else:
        form = JobForm()
    
    return render(request, 'jobs/job_form.html', {'form': form, 'action': 'Add'})


@login_required(login_url='login')
def job_update(request, pk):
    job = get_object_or_404(Job, pk=pk, user=request.user)
    
    if request.method == 'POST':
        form = JobForm(request.POST, instance=job)
        if form.is_valid():
            form.save()
            return redirect('job_list')
    else:
        form = JobForm(instance=job)
    
    return render(request, 'jobs/job_form.html', {'form': form, 'action': 'Edit'})


@login_required(login_url='login')
@require_http_methods(["POST"])
def job_delete(request, pk):
    job = get_object_or_404(Job, pk=pk, user=request.user)
    job.delete()
    return redirect('job_list')


# Home/Index View
def home(request):
    if request.user.is_authenticated:
        return redirect('job_list')
    return redirect('login')


# REST API Endpoint
@login_required(login_url='login')
@require_http_methods(["GET"])
def api_jobs(request):
    jobs = Job.objects.filter(user=request.user).values()
    
    # Filter by status
    status = request.GET.get('status')
    if status:
        jobs = jobs.filter(status=status)
    
    jobs_list = list(jobs)
    # Format dates for JSON
    for job in jobs_list:
        job['applied_date'] = job['applied_date'].isoformat() if job['applied_date'] else None
        job['updated_date'] = job['updated_date'].isoformat() if job['updated_date'] else None
    
    return JsonResponse({
        'count': len(jobs_list),
        'jobs': jobs_list
    })
