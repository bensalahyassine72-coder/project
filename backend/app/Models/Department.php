<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Department extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

    public function employees()
    {
        return $this->hasMany(User::class);
    }

    public function chef()
    {
        return $this->hasOne(User::class)
            ->where('role', 'chef');
    }

    public function reports()
    {
        return $this->hasMany(Report::class);
    }
    
}