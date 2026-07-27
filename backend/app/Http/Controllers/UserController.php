<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index()
    {
        return User::with('department')->orderBy('name')->get();
    }

    public function store(Request $request)
{
    $phone = preg_replace('/\D/', '', $request->number);

    if ($phone) {
        $request->merge([
            'number' => '+216' . $phone,
        ]);
    }

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255', 'unique:users,email'],
        'password' => ['required', 'string', 'min:8'],
        'number' => [
            'required',
            'regex:/^\+216\d{8}$/',
            'unique:users,number',
        ],
        'role' => ['required', Rule::in(['employee', 'chef', 'admin'])],
        'department_id' => ['nullable', 'exists:departments,id'],
    ]);

    if (
        $validated['role'] === 'chef' &&
        !empty($validated['department_id'])
    ) {
        $chefExists = User::where('department_id', $validated['department_id'])
            ->where('role', 'chef')
            ->exists();

        if ($chefExists) {
            return response()->json([
                'message' => 'This department already has a chef.'
            ], 422);
        }
    }

    if (
        in_array($validated['role'], ['employee', 'chef']) &&
        empty($validated['department_id'])
    ) {
        return response()->json([
            'message' => 'Employees and chefs must belong to a department.'
        ], 422);
    }

    $user = User::create([
        ...$validated,
        'password' => Hash::make($validated['password']),
    ]);

    return response()->json(
        $user->load('department'),
        201
    );
}

    public function update(Request $request, User $user)
{

    if ($request->filled('number')) {

    $phone = preg_replace('/\D/', '', $request->number);

    if (str_starts_with($phone, '216')) {
        $phone = substr($phone, 3);
    }

    $request->merge([
        'number' => '+216' . $phone,
    ]);
}

    $validated = $request->validate([
        'name' => ['sometimes', 'required', 'string', 'max:255'],
        'email' => [
            'sometimes',
            'required',
            'email',
            'max:255',
            Rule::unique('users', 'email')->ignore($user),
        ],
        'number' => [
            'sometimes',
            'required',
            'regex:/^\+216\d{8}$/',
            Rule::unique('users', 'number')->ignore($user),
        ],
        'role' => ['sometimes', 'required', Rule::in(['employee', 'chef', 'admin'])],
        'department_id' => ['nullable', 'exists:departments,id'],
    ]);

    $role = $validated['role'] ?? $user->role;

    $departmentId = array_key_exists('department_id', $validated)
        ? $validated['department_id']
        : $user->department_id;

    if (
        in_array($role, ['employee', 'chef']) &&
        empty($departmentId)
    ) {
        return response()->json([
            'message' => 'Employees and chefs must belong to a department.'
        ], 422);
    }

    if (
        $role === 'chef' &&
        !empty($departmentId)
    ) {
        $chefExists = User::where('department_id', $departmentId)
            ->where('role', 'chef')
            ->where('id', '!=', $user->id)
            ->exists();

        if ($chefExists) {
            return response()->json([
                'message' => 'This department already has a chef.'
            ], 422);
        }
    }
    // Admins cannot have a department
    if ($role === 'admin') {
    $validated['department_id'] = null;
}
    if ($role === 'admin' && !empty($departmentId)) {
        return response()->json([
            'message' => 'Administrators cannot belong to a department.'
        ], 422);
    }
    

    $user->update($validated);

    return $user->fresh()->load('department');
}
    public function updateInfo(Request $request, User $user)
{
    $phone = preg_replace('/\D/', '', $request->number);

        if (str_starts_with($phone, '216')) {
            $phone = substr($phone, 3);
        }

        $request->merge([
            'number' => '+216' . $phone,
        ]);

    $validated = $request->validate([
        'name' => ['sometimes', 'required', 'string', 'max:255'],
        'email' => [
            'sometimes',
            'required',
            'email',
            'max:255',
            Rule::unique('users', 'email')->ignore($user),
        ],
        'number' => [
            'sometimes',
            'required',
            'regex:/^\+216\d{8}$/',
            Rule::unique('users', 'number')->ignore($user),
        ],
    ]);

    $user->update($validated);

    return $user->fresh()->load('department');
}
    public function updatePassword(Request $request, User $user)
    {
        $validated = $request->validate([
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user->update([
            'password' => Hash::make($validated['password']),
        ]);

        return response()->json(['message' => 'Password updated successfully.']);
    }

    public function destroy(User $user)
{
    if ($user->role === 'admin') {
        return response()->json([
            'message' => 'Administrators cannot be deleted.'
        ], 422);
    }

    $user->delete();

    return response()->json([
        'message' => 'User deleted successfully.'
    ]);
}
public function show(User $user)
{
    return response()->json($user->load('department'));
}
  
    
}
