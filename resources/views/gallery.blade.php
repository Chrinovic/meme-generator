@extends('layouts.app')

@section('content')
<section class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div>
            <p class="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">Collection</p>
            <h1 class="mt-2 text-3xl font-black tracking-tight text-zinc-900">Tous tes mèmes, au même endroit</h1>
            <p class="mt-2 text-sm text-zinc-600">Télécharge, partage ou supprime chaque création en un clic.</p>
        </div>

        <a href="{{ route('editor') }}" class="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-100 hover:bg-zinc-700">
            Créer un nouveau
        </a>
    </div>

@if (session('success'))
<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
    {{ session('success') }}
</div>
@endif

@if (session('error'))
<div class="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
    {{ session('error') }}
</div>
@endif

<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    @forelse ($memes as $meme)
    @php
    $imgUrl = asset('storage/' . $meme->image_path);
    @endphp

    <div class="rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm">
        <div class="aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
            <img src="{{ $imgUrl }}" alt="Mème #{{ $meme->id }}" class="w-full h-full object-contain" loading="lazy" />
        </div>

        <div class="mt-3 flex items-center justify-between">
            <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500">#{{ $meme->id }}</span>
            <span class="text-xs text-zinc-400">{{ $meme->created_at->diffForHumans() }}</span>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2">
                <a href="{{ route('memes.download', $meme) }}" class="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-center text-xs font-medium text-zinc-700 hover:bg-zinc-100">
                    Télécharger
                </a>

                <button type="button" class="shareBtn rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100" data-link="{{ $imgUrl }}" data-title="Mon mème #{{ $meme->id }}">
                    Partager
                </button>

                <button type="button" class="copyLinkBtn rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100" data-link="{{ $imgUrl }}">
                    Copier lien
                </button>

                <form method="POST" action="{{ route('memes.destroy', $meme) }}" class="inline deleteForm">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100">
                        Supprimer
                    </button>
                </form>
        </div>
    </div>
    @empty
    <div class="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-sm text-zinc-500">
        Aucun mème pour l’instant. Clique sur <span class="font-semibold text-zinc-700">Créer un nouveau</span> pour commencer.
    </div>
    @endforelse
</div>

<div>
    {{ $memes->links() }}
</div>

</section>

<script>
    document.addEventListener('click', async (e) => {
        const copyBtn = e.target.closest('.copyLinkBtn');
        if (copyBtn) {
            const link = copyBtn.getAttribute('data-link');
            try {
                await navigator.clipboard.writeText(link);
                copyBtn.textContent = 'Copié !';
                setTimeout(() => copyBtn.textContent = 'Copier lien', 1200);
            } catch {
                alert('Impossible de copier. Lien : ' + link);
            }
            return;
        }

        const shareBtn = e.target.closest('.shareBtn');
        if (shareBtn) {
            const link = shareBtn.getAttribute('data-link');
            const title = shareBtn.getAttribute('data-title') || 'Mème';
            try {
                if (navigator.share) {
                    await navigator.share({
                        title
                        , text: 'Regarde ce mème 😄'
                        , url: link
                    });
                } else {
                    // Fallback simple
                    await navigator.clipboard.writeText(link);
                    alert('Partage non supporté ici. Lien copié : ' + link);
                }
            } catch (err) {
                // Si l’utilisateur annule, pas grave
                console.log('share canceled/failed', err);
            }
            return;
        }
    });

    document.addEventListener('submit', (e) => {
        const form = e.target.closest('.deleteForm');
        if (!form) return;

        const ok = confirm('Êtes-vous sûr de vouloir supprimer ce mème ? (action irréversible)');
        if (!ok) e.preventDefault();
    });

</script>
@endsection
