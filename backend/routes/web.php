<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');


Route::get('/reset-password/{token}', function (string $token) {
    return redirect("http://localhost:5173/reset-password?token={$token}&email=".request('email'));
})->name('password.reset');
