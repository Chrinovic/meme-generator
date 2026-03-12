<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'spa')->name('spa');
Route::view('/{path?}', 'spa')
	->where('path', '^(?!api).*$');
