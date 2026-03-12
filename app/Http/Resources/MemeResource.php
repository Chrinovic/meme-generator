<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MemeResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'topText' => $this->top_text,
            'bottomText' => $this->bottom_text,
            'imageUrl' => asset('storage/'.$this->image_path),
            'downloadUrl' => route('api.memes.download', $this->resource),
            'createdAt' => $this->created_at?->toIso8601String(),
            'createdHuman' => $this->created_at?->diffForHumans(),
        ];
    }
}