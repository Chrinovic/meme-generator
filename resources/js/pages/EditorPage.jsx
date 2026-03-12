import { startTransition, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EditorControls from '../components/EditorControls';
import PreviewStage from '../components/PreviewStage';
import useMemeComposer from '../hooks/useMemeComposer';
import { createMeme } from '../lib/api';

export default function EditorPage() {
    const navigate = useNavigate();
    const composer = useMemeComposer();
    const [isSaving, setIsSaving] = useState(false);

    const saveToVault = async () => {
        try {
            setIsSaving(true);
            composer.setStatus({ tone: 'info', message: 'Saving your riot to the vault...' });

            const blob = await composer.exportBlob();
            const formData = new FormData();
            formData.append('top_text', composer.controls.topText);
            formData.append('bottom_text', composer.controls.bottomText);
            formData.append('meme_file', blob, 'meme-riot.png');

            const payload = await createMeme(formData);

            startTransition(() => {
                navigate('/gallery', {
                    state: {
                        flash: `Meme #${payload.data.id} dropped into the vault.`,
                    },
                });
            });
        } catch (error) {
            composer.setStatus({ tone: 'error', message: error.message });
        } finally {
            setIsSaving(false);
        }
    };

    const onDrop = async (event) => {
        event.preventDefault();
        const file = event.dataTransfer?.files?.[0];
        await composer.handleFile(file);
    };

    return (
        <section className="page-enter space-y-8 pb-12">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="glass-panel rounded-[36px] p-7 sm:p-9">
                    <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h1 className="display-title text-6xl leading-[0.9] text-slate-950 sm:text-7xl">Make it loud.</h1>
                            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
                                Drop an image, write your caption, and export it as PNG or save it straight to the vault.
                            </p>
                        </div>
                        <div className="rounded-[28px] bg-slate-900 px-5 py-4 text-sm font-medium text-white shadow-lg shadow-slate-900/15">
                            Meme Riot
                            <br />
                            Studio
                        </div>
                    </div>
                </div>

                <div className="rounded-[36px] border border-slate-900/10 bg-slate-900 p-7 text-white shadow-[0_26px_60px_rgba(15,23,42,0.22)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">Workflow</p>
                    <div className="mt-5 grid gap-4 text-sm text-white/80 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                        <div className="rounded-[24px] bg-white/8 p-4">
                            <p className="display-title text-3xl text-cyan-300">01</p>
                            <p className="mt-2 font-semibold text-white">Drop an image</p>
                        </div>
                        <div className="rounded-[24px] bg-white/8 p-4">
                            <p className="display-title text-3xl text-orange-300">02</p>
                            <p className="mt-2 font-semibold text-white">Tune the caption</p>
                        </div>
                        <div className="rounded-[24px] bg-white/8 p-4">
                            <p className="display-title text-3xl text-emerald-300">03</p>
                            <p className="mt-2 font-semibold text-white">Publish to vault</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
                <div>
                    <input
                        ref={composer.fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0];
                            composer.handleFile(file);
                        }}
                    />

                    <EditorControls
                        controls={composer.controls}
                        canExport={composer.canExport}
                        isSaving={isSaving}
                        onChange={composer.setControl}
                        onPickImage={composer.openFilePicker}
                        onToggleOutline={() => composer.setControl('outlineEnabled', !composer.controls.outlineEnabled)}
                        onDownload={composer.download}
                        onSave={saveToVault}
                        onReset={composer.reset}
                        onDrop={onDrop}
                        onDragOver={(event) => event.preventDefault()}
                    />
                </div>

                <PreviewStage canvasRef={composer.canvasRef} status={composer.status} />
            </div>
        </section>
    );
}