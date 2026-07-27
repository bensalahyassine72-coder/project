<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Illuminate\Http\Request;
use App\Models\Department;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'employee') {
            $query = Report::where('assigned_to_id', $user->id);

           return response()->json([
                'my_reports' => (clone $query)->count(),
                'open' => (clone $query)->where('status','Ouvert')->count(),
                'in_progress' => (clone $query)->where('status','En cours')->count(),
                'resolved' => (clone $query)->where('status','Résolu')->count(),
            ]);
        }

        if ($user->role === 'chef') {

            return response()->json([

                'assigned' => Report::where(
                    'assigned_to',
                    $user->id
                )->count(),

                'Ouvert' => Report::where(
                    'assigned_to',
                    $user->id
                )->where(
                    'status',
                    'Ouvert'
                )->count(),

                'En cours' => Report::where(
                    'assigned_to',
                    $user->id
                )->where(
                    'status',
                    'En cours'
                )->count(),

                'Résolu' => Report::where(
                    'assigned_to',
                    $user->id
                )->where(
                    'status',
                    'Résolu'
                )->count(),
            ]);
        }

        return response()->json([

            'employees' => \App\Models\User::where(
                'role',
                'employee'
            )->count(),

            'chefs' => \App\Models\User::where(
                'role',
                'chef'
            )->count(),

            'reports' => Report::count(),

            'Ouvert' => Report::where(
                'status',
                'Ouvert'
            )->count(),

            'En cours' => Report::where(
                'status',
                'En cours'
            )->count(),

            'Résolu' => Report::where(
                'status',
                'Résolu'
            )->count(),

            'Department' => Department::count(),

            
        ]);
    }
}
