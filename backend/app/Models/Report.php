<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
    'title',
    'description',
    'category',
    'priority',
    'status',

    'employee_id',
    'chef_id',

    'assigned_to_id',
    'assigned_by_id',

    'department_id',
];

    public function user()
    {
        return $this->belongsTo(User::class, 'employee_id');
    }

   
    public function comments()
{
    return $this->hasMany(Comment::class);
}
public function employee()
{
    return $this->belongsTo(User::class, 'employee_id');
}

public function chef()
{
    return $this->belongsTo(User::class, 'chef_id');
}

public function department()
{
    return $this->belongsTo(Department::class);
}
public function assignedTo()
{
    return $this->belongsTo(User::class, 'assigned_to_id');
}

public function assignedBy()
{
    return $this->belongsTo(User::class, 'assigned_by_id');
}
}
