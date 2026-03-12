<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Générateur de Mèmes</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen bg-zinc-100 text-zinc-900 antialiased">
    <div class="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(161,161,170,0.22),transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(82,82,91,0.18),transparent_36%)]"></div>

    <header class="sticky top-0 z-20 border-b border-zinc-200/80 bg-zinc-100/90 backdrop-blur">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <a href="{{ route('editor') }}" class="inline-flex items-center gap-3">
                <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-sm font-bold text-zinc-100">M</span>
                <span class="text-sm font-semibold tracking-wide text-zinc-700">STUDIO MEME</span>
            </a>

            <nav class="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-1 text-sm shadow-sm">
                <a href="{{ route('editor') }}" class="rounded-xl px-4 py-2 transition {{ request()->routeIs('editor') ? 'bg-zinc-900 text-zinc-100' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900' }}">
                    Atelier
                </a>
                <a href="{{ route('gallery') }}" class="rounded-xl px-4 py-2 transition {{ request()->routeIs('gallery') ? 'bg-zinc-900 text-zinc-100' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900' }}">
                    Collection
                </a>
            </nav>
        </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8 md:py-10">
        @yield('content')
    </main>

    <footer class="mx-auto max-w-6xl px-4 pb-10 text-xs text-zinc-500">
        © {{ date('Y') }} · Meme Studio
    </footer>

</body>
</html>
