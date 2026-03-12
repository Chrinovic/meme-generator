<?php

namespace App\Services;

use App\Models\Meme;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MemeService
{
    public function store(UploadedFile $file, ?string $topText, ?string $bottomText): Meme
    {
        return DB::transaction(function () use ($file, $topText, $bottomText) {
            $filename = sprintf('%s.png', Str::uuid());
            $path = sprintf('memes/%s', $filename);

            Storage::disk('public')->putFileAs('memes', $file, $filename);

            return Meme::query()->create([
                'image_path' => $path,
                'top_text' => $topText,
                'bottom_text' => $bottomText,
            ]);
        });
    }

    public function delete(Meme $meme): void
    {
        DB::transaction(function () use ($meme) {
            if ($meme->image_path && Storage::disk('public')->exists($meme->image_path)) {
                Storage::disk('public')->delete($meme->image_path);
            }

            $meme->delete();
        });
    }
}