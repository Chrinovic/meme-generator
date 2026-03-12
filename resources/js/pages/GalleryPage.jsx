import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import GalleryCard from '../components/GalleryCard';
import { fetchMemes, removeMeme } from '../lib/api';

export default function GalleryPage() {
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [memes, setMemes] = useState([]);
    const [meta, setMeta] = useState({ currentPage: 1, lastPage: 1, total: 0 });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [busyId, setBusyId] = useState(null);
    const page = Number(searchParams.get('page') || '1');

    useEffect(() => {
        let active = true;

        const load = async () => {
            try {
                setIsLoading(true);
                setError('');
                const payload = await fetchMemes(page);
                if (!active) {
                    return;
                }

                setMemes(payload.data);
                setMeta(payload.meta);
            } catch (requestError) {
                if (active) {
                    setError(requestError.message);
                }
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        };

        load();

        return () => {
            active = false;
        };
    }, [page]);

    const flash = useMemo(() => location.state?.flash ?? '', [location.state]);

    const handleCopyLink = async (meme) => {
        try {
            await navigator.clipboard.writeText(meme.imageUrl);
        } catch {
            window.alert(`Copy failed. Use this link instead: ${meme.imageUrl}`);
        }
    };

    const handleShare = async (meme) => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: `Meme #${meme.id}`,
                    text: 'Fresh meme from Meme Riot Studio',
                    url: meme.imageUrl,
                });
                return;
            }

            await handleCopyLink(meme);
        } catch {
            // Ignore canceled shares.
        }
    };

    const handleDelete = async (meme) => {
        const confirmed = window.confirm(`Delete meme #${meme.id}? This cannot be undone.`);
        if (!confirmed) {
            return;
        }

        try {
            setBusyId(meme.id);
            await removeMeme(meme.id);
            setMemes((current) => current.filter((item) => item.id !== meme.id));
            setMeta((current) => ({
                ...current,
                total: Math.max(0, current.total - 1),
            }));
        } catch (requestError) {
            window.alert(requestError.message);
        } finally {
            setBusyId(null);
        }
    };

    return (
        <section className="page-enter space-y-8 pb-12">
            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <div className="glass-panel rounded-[36px] p-7 sm:p-9">
                    <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Gallery route</p>
                    <h1 className="display-title mt-4 text-6xl leading-[0.9] text-slate-950 sm:text-7xl">Vault mode.</h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
                        Every saved PNG is served back through the API layer, with lightweight pagination and direct actions for
                        download, sharing, and cleanup.
                    </p>
                </div>

                <div className="glass-panel rounded-[36px] p-7 sm:p-9">
                    <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">Stats</p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-[26px] bg-white/80 p-4">
                            <p className="display-title text-4xl text-slate-950">{meta.total}</p>
                            <p className="mt-2 text-sm text-slate-600">Memes stored</p>
                        </div>
                        <div className="rounded-[26px] bg-cyan-100 p-4">
                            <p className="display-title text-4xl text-slate-950">{meta.currentPage}</p>
                            <p className="mt-2 text-sm text-slate-700">Current page</p>
                        </div>
                        <div className="rounded-[26px] bg-orange-100 p-4">
                            <p className="display-title text-4xl text-slate-950">{meta.lastPage}</p>
                            <p className="mt-2 text-sm text-slate-700">Total pages</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-2">
                    {flash ? <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">{flash}</div> : null}
                    {error ? <div className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">{error}</div> : null}
                </div>
                <Link to="/" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-coral-500">
                    Create another
                </Link>
            </div>

            {isLoading ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="glass-panel h-80 animate-pulse rounded-[28px]" />
                    ))}
                </div>
            ) : memes.length ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {memes.map((meme) => (
                        <GalleryCard
                            key={meme.id}
                            meme={meme}
                            onCopyLink={handleCopyLink}
                            onShare={handleShare}
                            onDelete={handleDelete}
                            isDeleting={busyId === meme.id}
                        />
                    ))}
                </div>
            ) : (
                <div className="glass-panel rounded-[32px] p-10 text-center">
                    <p className="display-title text-5xl text-slate-950">No loot yet.</p>
                    <p className="mt-3 text-base text-slate-600">Save your first meme from the editor and it will appear here.</p>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setSearchParams({ page: String(page - 1) })}
                    className="rounded-full border border-slate-900/10 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Previous
                </button>
                <div className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
                    Page {page} / {Math.max(meta.lastPage, 1)}
                </div>
                <button
                    type="button"
                    disabled={page >= meta.lastPage}
                    onClick={() => setSearchParams({ page: String(page + 1) })}
                    className="rounded-full border border-slate-900/10 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </section>
    );
}