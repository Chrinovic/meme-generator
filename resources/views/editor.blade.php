@extends('layouts.app')

@section('content')
<section class="space-y-6">
    <div class="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <p class="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">Atelier créatif</p>
        <h1 class="mt-2 text-3xl font-black tracking-tight text-zinc-900">Fabrique ton mème en 30 secondes</h1>
        <p class="mt-3 max-w-2xl text-sm text-zinc-600">
            Glisse ton image, écris ton message, et exporte direct en PNG ou vers la galerie.
        </p>
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <form id="memeForm" method="POST" action="{{ route('memes.store') }}" enctype="multipart/form-data" class="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            @csrf

            <div class="flex items-center justify-between gap-3 border-b border-zinc-100 pb-4">
                <h2 class="text-base font-semibold text-zinc-900">Contrôles</h2>
                <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500">PNG/JPG · max 5MB</span>
            </div>

            @if ($errors->any())
            <div class="mt-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                <ul class="list-disc pl-5 space-y-1">
                    @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
            @endif

            <div class="mt-4 space-y-4">
                <div>
                    <label class="text-xs font-medium uppercase tracking-wider text-zinc-500">Image source</label>

                    <div id="dropZone" class="mt-2 cursor-pointer rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-5 transition hover:border-zinc-400 hover:bg-zinc-100/60">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <p class="text-sm font-medium text-zinc-800">Cliquer ou glisser-déposer</p>
                                <p class="mt-1 text-xs text-zinc-500">Chargement local, aucun upload automatique</p>
                            </div>
                            <button type="button" id="pickImageBtn" class="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700">
                                Choisir
                            </button>
                        </div>
                    </div>

                    <input id="imageInput" type="file" accept="image/png,image/jpeg" class="hidden" />
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                        <label class="text-xs font-medium uppercase tracking-wider text-zinc-500">Texte haut</label>
                        <input id="topText" name="top_text" type="text" maxlength="100" placeholder="QUAND LE BUILD PASSE" class="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-300" />
                    </div>
                    <div>
                        <label class="text-xs font-medium uppercase tracking-wider text-zinc-500">Texte bas</label>
                        <input id="bottomText" name="bottom_text" type="text" maxlength="100" placeholder="ET EN PROD AUSSI" class="mt-2 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-300" />
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                        <label class="text-xs font-medium uppercase tracking-wider text-zinc-500">Taille du texte</label>
                        <input id="textSize" type="range" min="20" max="80" value="48" class="mt-3 w-full" />
                        <p class="mt-1 text-xs text-zinc-600"><span id="textSizeLabel">48</span> px</p>
                    </div>
                    <div class="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                        <div>
                            <p class="text-xs font-medium uppercase tracking-wider text-zinc-500">Contour</p>
                            <p class="text-sm font-semibold text-zinc-800"><span id="outlineLabel">Activé</span></p>
                        </div>
                        <button type="button" id="toggleOutline" class="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100">
                            Basculer
                        </button>
                    </div>
                </div>

                <div class="flex flex-wrap gap-3 pt-2">
                    <button type="button" id="downloadBtn" class="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-100 hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50" disabled>
                        Télécharger
                    </button>

                    <button type="button" id="saveBtn" class="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50" disabled>
                        Enregistrer
                    </button>

                    <button type="button" id="resetBtn" class="ml-auto rounded-xl px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-100">
                        Réinitialiser
                    </button>
                </div>

                <div id="statusBox" class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-500">
                    Sélectionne une image pour activer l’aperçu.
                </div>
            </div>
        </form>

        <section class="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between">
                <h2 class="text-base font-semibold text-zinc-900">Aperçu en direct</h2>
                <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500">Canvas</span>
            </div>

            <div class="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
                <canvas id="memeCanvas" class="w-full rounded-xl bg-zinc-900"></canvas>
            </div>

            <p class="mt-3 text-xs text-zinc-500">Astuce : écris en majuscules pour un rendu plus “mème”.</p>
        </section>
    </div>
</section>
@endsection
