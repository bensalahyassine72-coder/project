<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReportResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            'title' => $this->title,

            'description' => $this->description,

            'category' => $this->category,

            'priority' => $this->priority,

            'status' => $this->status,


            'created_at' => $this->created_at,

            'employee' => [
                'id' => $this->employee?->id,
                'name' => $this->employee?->name,
                'email' => $this->employee?->email,
            ],

            'chef' => [
                'id' => $this->chef?->id,
                'name' => $this->chef?->name,
            ],
            'assigned_to_id' => $this->assigned_to_id,
            'assigned_by_id' => $this->assigned_by_id,

            'department' => [
                'id' => $this->department?->id,
                'name' => $this->department?->name,
            ],

        ];
    }
}
