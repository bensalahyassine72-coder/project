<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\Auth\PasswordResetController;


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);



Route::post('/forgot-password', [PasswordResetController::class, 'forgot']);
Route::post('/reset-password', [PasswordResetController::class, 'reset']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/users/{user}', [UserController::class, 'show']);

    Route::patch('/users/{user}/info', [UserController::class, 'updateInfo']);

    Route::patch('/users/{user}/password', [UserController::class, 'updatePassword']);
    
    Route::post('/reports', [ReportController::class, 'store']);

    Route::get('/reports', [ReportController::class, 'index']);
    Route::get('/reports/assign',[ReportController::class, 'Report_assign']);

    Route::get('/reports/{report}', [ReportController::class, 'show']);

    Route::put('/reports/{report}', [ReportController::class, 'update']);

    Route::delete('/reports/{report}', [ReportController::class, 'destroy']);
    
    Route::get('/assigned-reports', [ReportController::class, 'assignedReports']);

    Route::patch('/reports/{report}/status', [ReportController::class, 'updateStatus']);
    
    Route::get('/department/{id}/name', [DepartmentController::class, 'getDepartmentName']);

    Route::get('/dashboard',[DashboardController::class, 'index']);



});







Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {

    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::delete('/users/{user}', [UserController::class, 'destroy']);
    Route::get('/departments', [DepartmentController::class, 'departments']);
    Route::post('/departments', [DepartmentController::class, 'addDepartment']);
    Route::delete('/departments/{department}', [DepartmentController::class, 'deleteDepartment']);
    Route::put('/users/{user}', [UserController::class, 'update']);

    });
Route::middleware(['auth:sanctum','role:chef'])->group(function () {

    Route::get('/assignable-users',
    [ReportController::class,'assignableUsers']);
    Route::patch('/reports/{report}/assign', [ReportController::class, 'assignReport']);

});