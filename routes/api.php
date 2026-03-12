<?php

use App\Http\Controllers\MemeApiController;
use Illuminate\Support\Facades\Route;

Route::get('/memes', [MemeApiController::class, 'index'])->name('api.memes.index');
Route::post('/memes', [MemeApiController::class, 'store'])->name('api.memes.store');
Route::get('/memes/{meme}/download', [MemeApiController::class, 'download'])->name('api.memes.download');
Route::delete('/memes/{meme}', [MemeApiController::class, 'destroy'])->name('api.memes.destroy');