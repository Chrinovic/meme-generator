<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMemeRequest;
use App\Http\Resources\MemeResource;
use App\Models\Meme;
use App\Services\MemeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MemeApiController extends Controller
{
    public function __construct(private readonly MemeService $memeService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $perPage = min(max((int) $request->integer('per_page', 9), 1), 24);
        $memes = Meme::query()->latest()->paginate($perPage)->withQueryString();

        return response()->json([
            'data' => MemeResource::collection($memes->getCollection()),
            'meta' => [
                'currentPage' => $memes->currentPage(),
                'lastPage' => $memes->lastPage(),
                'perPage' => $memes->perPage(),
                'total' => $memes->total(),
            ],
        ]);
    }

    public function store(StoreMemeRequest $request): JsonResponse
    {
        $meme = $this->memeService->store(
            file: $request->file('meme_file'),
            topText: $request->validated('top_text'),
            bottomText: $request->validated('bottom_text'),
        );

        return response()->json([
            'data' => new MemeResource($meme),
            'message' => 'Meme saved.',
        ], 201);
    }

    public function download(Meme $meme)
    {
        abort_unless(Storage::disk('public')->exists($meme->image_path), 404);

        return Storage::disk('public')->download($meme->image_path, sprintf('meme-%s.png', $meme->id));
    }

    public function destroy(Meme $meme): JsonResponse
    {
        $this->memeService->delete($meme);

        return response()->json([
            'message' => 'Meme deleted.',
        ]);
    }
}