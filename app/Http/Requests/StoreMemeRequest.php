<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMemeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'meme_file' => ['required', 'file', 'mimes:png', 'max:5120'],
            'top_text' => ['nullable', 'string', 'max:100'],
            'bottom_text' => ['nullable', 'string', 'max:100'],
        ];
    }
}