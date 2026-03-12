export default function GalleryCard({ meme, onCopyLink, onShare, onDelete, isDeleting }) {
    return (
        <article className="glass-panel card-pop rounded-[28px] p-4 transition hover:-translate-y-1">
            <div className="overflow-hidden rounded-[22px] border border-white/70 bg-white/70">
                <img src={meme.imageUrl} alt={`Meme ${meme.id}`} className="aspect-[4/3] h-full w-full object-contain" loading="lazy" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                    <p className="display-title text-3xl leading-none text-slate-950">#{meme.id}</p>
                    <p className="mt-1 text-sm text-slate-600">{meme.createdHuman}</p>
                </div>
                <div className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                    Vault
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold">
                <a href={meme.downloadUrl} className="rounded-full bg-slate-900 px-4 py-3 text-center text-white transition hover:bg-coral-500">
                    Download
                </a>
                <button type="button" onClick={() => onShare(meme)} className="rounded-full bg-cyan-300 px-4 py-3 text-slate-950 transition hover:bg-cyan-200">
                    Share
                </button>
                <button type="button" onClick={() => onCopyLink(meme)} className="rounded-full border border-slate-900/10 bg-white/80 px-4 py-3 text-slate-700 transition hover:bg-white">
                    Copy link
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(meme)}
                    disabled={isDeleting}
                    className="rounded-full border border-red-200 bg-red-50 px-4 py-3 text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
            </div>
        </article>
    );
}