<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReportRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }


    public function rules(): array
    {
        return [
            'title' => [
                'required',
                'string',
                'max:255'
            ],

            'description' => [
                'required',
                'string'
            ],

            'category' => [
                'required',
                'string',
                'max:100'
            ],

            'priority' => [
                'required',
                'in:Faible,Moyenne,Élevée,Critique'
            ],
            'attachment' => [
    'nullable',
    'file',
    'max:5120',
    'mimes:jpg,jpeg,png,pdf,txt'
],
        ];
    }
}