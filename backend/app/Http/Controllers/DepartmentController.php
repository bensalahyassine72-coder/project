<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;

class DepartmentController extends Controller
{
    //
     public function departments()
{
    $departments = Department::withCount('employees')
        ->with([
            'chef:id,name,email,department_id'
        ])
        ->orderBy('name')
        ->get();

    return response()->json($departments);
}
    public function addDepartment(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:departments,name'],
        ]);

        $department = Department::create($validated);
        return response()->json($department, 201);
    }
    public function deleteDepartment(Department $department)
    {
        $department->delete();
        return response()->json(['message' => 'Department deleted successfully.'], 200);
    }
    public function getDepartmentName($id)
    {
        $department = Department::findOrFail($id);
        return response()->json(['name' => $department->name]);
    }

}
