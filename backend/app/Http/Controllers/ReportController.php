<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReportRequest;
use App\Http\Resources\ReportResource;
use App\Models\Report;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\ReportAssignedMail;
use App\Services\WhatsAppService;

class ReportController extends Controller
{
public function index(Request $request)
{
    $user = $request->user();

    $query = Report::with([
        'employee',
        'chef',
        'department',
        'assignedTo',
        'assignedBy',
    ]);

    if ($user->role === 'employee') {
        $query->where('employee_id', $user->id);
    } elseif ($user->role === 'chef') {
        $query->where('chef_id', $user->id);
    }


    $reports = $query->latest()->get();
    

    return ReportResource::collection($reports);
}

    public function store(StoreReportRequest $request)
    {
        $user = $request->user();

        if ($user->role !== 'employee' && $user->role !== 'chef') {
            return response()->json(['message' => 'Only employees and chefs can create reports.'], 403);
        }

        if (! $user->department_id) {
            return response()->json(['message' => 'Your account is not assigned to a department.'], 422);
        }

        $validated = $request->validated();

        $chef = User::where('department_id', $user->department_id)
            ->where('role', 'chef')
            ->first();

        $report = Report::create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'category' => $validated['category'],
            'priority' => $validated['priority'],
            'employee_id' => $user->id,
            'chef_id' => $chef?->id,
            'assigned_to_id' => null,
            'assigned_by_id' => null,
            'department_id' => $user->department_id,
            'status' => 'Ouvert',
        ]);

        return response()->json([
            'message' => 'Report created successfully.',
            'report' => new ReportResource($report->load([
    'employee',
    'chef',
    'department',
    'assignedTo',
    'assignedBy',
])),
        ], 201);
    }

    public function show(Request $request, Report $report)
{
    $user = $request->user();

    if (
        $user->role === 'employee' &&
        $report->employee_id !== $user->id &&
        $report->assigned_to_id !== $user->id
    ) {
        return response()->json([
            'message' => 'Unauthorized.'
        ], 403);
    }

    if (
        $user->role === 'chef' &&
        $report->chef_id !== $user->id
    ) {
        return response()->json([
            'message' => 'Unauthorized.'
        ], 403);
    }

    return new ReportResource($report->load([
        'employee',
        'chef',
        'department',
        'assignedTo',
        'assignedBy',
    ]));
}

   public function updateStatus(Request $request, Report $report)
{
    $user = $request->user();

    if (
        $user->role !== 'admin' &&
        $user->role !== 'chef' &&
        $report->assigned_to_id !== $user->id
    ) {
        return response()->json([
            'message' => 'Unauthorized.'
        ], 403);
    }

    $validated = $request->validate([
        'status' => 'required|in:Ouvert,En cours,Résolu'
    ]);

    $report->update([
        'status' => $validated['status']
    ]);

    return new ReportResource($report->fresh()->load([
        'employee',
        'chef',
        'department',
        'assignedTo',
        'assignedBy',
    ]));
}

     


    public function assignReport(Request $request, Report $report, WhatsAppService $whatsApp)
{   

    $validated = $request->validate([
        'assigned_to_id' => 'required|exists:users,id',
    ]);

    $user = User::findOrFail($validated['assigned_to_id']);

    if (!in_array($user->role, ['employee', 'chef'])) {
        return response()->json([
            'message' => 'Invalid assignee.'
        ], 422);
    }

    if ($user->role === 'employee') {

        $report->update([
            'assigned_to_id' => $user->id,
            'assigned_by_id' => $request->user()->id,
        ]);

        Mail::to($user->email)->later(now()->addSeconds(5),
            new ReportAssignedMail($report->fresh()->load('assignedTo'))
        );
        $whatsApp->send(
        $user->number,
        "Hello {$user->name},

        A new report has been assigned to you.

        Title: {$report->title}
        Category: {$report->category}
        Priority: {$report->priority}

        Please log in to the Help Desk system."
        );

    } else {

        $report->update([
            'chef_id' => $user->id,
        ]);
        Mail::to($user->email)->later(now()->addSeconds(5),
            new ReportAssignedMail($report->fresh()->load('chef'))
        );

    }

    return new ReportResource(
        $report->fresh()->load([
            'employee',
            'chef',
            'department',
            'assignedTo',
            'assignedBy',
        ])
    );
}
   

public function destroy(Report $report)
    {
        $report->delete();

        return response()->noContent();
    }
    public function assignableUsers(Request $request)
{
    $chef = $request->user();
    if ($chef->role !== 'chef') {
    return response()->json([
        'message' => 'Unauthorized.'
    ],403);
}

    $users = User::where(function ($query) use ($chef) {

            $query->where(function ($q) use ($chef) {

                $q->where('department_id', $chef->department_id)
                  ->where('role', 'employee');

            })

            ->orWhere('role', 'chef');

        })
        ->select('id','name','role')
        ->get();

    return response()->json($users);
}
public function assignedReports(Request $request)
{
    $user = $request->user();

    $reports = Report::with([
        'employee',
        'chef',
        'department',
        'assignedBy'
    ])
    ->where('assigned_to_id', $user->id)
    ->where('status', '!=', 'Résolu')
    ->latest()
    ->get();

    return ReportResource::collection($reports);
}
public function Report_assign(Request $request)
{
    $user = $request->user();

    $reports = Report::with([
        'employee',
        'chef',
        'department',
        'assignedTo',
        'assignedBy',
    ])
    ->where('chef_id', $user->id)
    ->whereNull('assigned_to_id')
    ->latest()
    ->get();

    return ReportResource::collection($reports);
}
}
