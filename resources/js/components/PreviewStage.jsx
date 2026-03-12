export default function PreviewStage({ canvasRef, status }) {
    const statusTone = {
        idle: 'border-slate-900/10 bg-white/70 text-slate-600',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        error: 'border-red-200 bg-red-50 text-red-700',
        info: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    }[status.tone] || 'border-slate-900/10 bg-white/70 text-slate-600';

    return (
        <section className="glass-panel card-pop rounded-[32px] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/8 pb-5">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Preview stage</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-950">Live canvas render</h2>
                </div>
                <div className="rounded-full bg-gradient-to-r from-cyan-200 to-orange-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-900">
                    Instant redraw
                </div>
            </div>

            <div className="checkerboard mt-6 overflow-hidden rounded-[28px] border border-white/70 p-3 shadow-inner shadow-white/60">
                <canvas ref={canvasRef} className="min-h-[320px] w-full rounded-[24px] bg-slate-950 object-contain" />
            </div>

            <div className={`mt-5 rounded-[24px] border px-4 py-4 text-sm ${statusTone}`}>
                {status.message}
            </div>
        </section>
    );
}