export default function EditorControls({
    controls,
    canExport,
    isSaving,
    onChange,
    onPickImage,
    onToggleOutline,
    onDownload,
    onSave,
    onReset,
    onDrop,
    onDragOver,
}) {
    return (
        <section className="glass-panel card-pop rounded-[32px] p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/8 pb-5">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Control deck</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-950">Shape the punchline</h2>
                </div>
                <div className="rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-600">
                    PNG export · 5 MB max
                </div>
            </div>

            <div className="mt-6 space-y-5">
                <button
                    type="button"
                    onClick={onPickImage}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    className="group flex w-full flex-col items-start justify-between gap-4 rounded-[28px] border border-dashed border-slate-900/15 bg-white/75 p-6 text-left transition hover:-translate-y-0.5 hover:border-slate-900/30 hover:shadow-lg hover:shadow-slate-900/5"
                >
                    <div className="flex w-full items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold text-slate-950">Drop an image or pick a file</p>
                            <p className="mt-2 max-w-md text-sm text-slate-600">
                                The image stays local until you explicitly save the final PNG into the vault.
                            </p>
                        </div>
                        <div className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition group-hover:bg-coral-500">
                            Upload
                        </div>
                    </div>
                </button>

                <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Top text</span>
                        <input
                            value={controls.topText}
                            onChange={(event) => onChange('topText', event.target.value)}
                            maxLength={100}
                            placeholder="WHEN THE DEPLOY WORKS"
                            className="mt-2 w-full rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm text-slate-950 shadow-inner shadow-white/60 outline-none transition focus:border-slate-900/30"
                        />
                    </label>

                    <label className="block">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Bottom text</span>
                        <input
                            value={controls.bottomText}
                            onChange={(event) => onChange('bottomText', event.target.value)}
                            maxLength={100}
                            placeholder="AND PROD AGREES"
                            className="mt-2 w-full rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm text-slate-950 shadow-inner shadow-white/60 outline-none transition focus:border-slate-900/30"
                        />
                    </label>
                </div>

                <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[28px] bg-gradient-to-br from-white to-orange-50 p-5 shadow-lg shadow-orange-100/60">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Text size</p>
                                <p className="mt-2 text-3xl font-bold text-slate-950">{controls.textSize}px</p>
                            </div>
                            <div className="rounded-2xl bg-slate-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white">
                                Impact mode
                            </div>
                        </div>

                        <input
                            type="range"
                            min="24"
                            max="88"
                            value={controls.textSize}
                            onChange={(event) => onChange('textSize', Number(event.target.value))}
                            className="mt-5 w-full accent-slate-900"
                        />
                    </div>

                    <div className="rounded-[28px] bg-slate-900 p-5 text-white shadow-lg shadow-slate-900/20">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Outline</p>
                        <p className="mt-3 text-2xl font-bold">{controls.outlineEnabled ? 'Enabled' : 'Muted'}</p>
                        <p className="mt-2 text-sm text-white/70">Switch between blunt sticker text and a softer poster-style treatment.</p>
                        <button
                            type="button"
                            onClick={onToggleOutline}
                            className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-cyan-200"
                        >
                            Toggle outline
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={onDownload}
                        disabled={!canExport}
                        className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coral-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Download PNG
                    </button>
                    <button
                        type="button"
                        onClick={onSave}
                        disabled={!canExport || isSaving}
                        className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {isSaving ? 'Saving...' : 'Save to vault'}
                    </button>
                    <button
                        type="button"
                        onClick={onReset}
                        className="rounded-full border border-slate-900/10 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                    >
                        Reset stage
                    </button>
                </div>
            </div>
        </section>
    );
}