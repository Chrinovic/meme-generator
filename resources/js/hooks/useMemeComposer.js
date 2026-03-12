import { useEffect, useRef, useState } from 'react';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/png', 'image/jpeg'];
const INITIAL_STATUS = {
    tone: 'idle',
    message: 'Pick an image to wake up the preview stage.',
};
const INITIAL_CONTROLS = {
    topText: '',
    bottomText: '',
    textSize: 52,
    outlineEnabled: true,
};

function wrapLines(context, text, maxWidth) {
    return text
        .split(' ')
        .filter(Boolean)
        .reduce((lines, word) => {
            const currentLine = lines.at(-1) ?? '';
            const nextLine = currentLine ? `${currentLine} ${word}` : word;

            if (currentLine && context.measureText(nextLine).width > maxWidth) {
                return [...lines, word];
            }

            return [...lines.slice(0, -1), nextLine];
        }, [''])
        .filter(Boolean);
}

function drawMeme(canvas, image, controls) {
    const context = canvas.getContext('2d');
    if (!context || !image) {
        return;
    }

    const naturalWidth = image.naturalWidth || image.width;
    const naturalHeight = image.naturalHeight || image.height;
    const ratio = naturalWidth > 1200 ? 1200 / naturalWidth : 1;
    const width = Math.round(naturalWidth * ratio);
    const height = Math.round(naturalHeight * ratio);

    canvas.width = width;
    canvas.height = height;

    context.clearRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    const fontSize = Number(controls.textSize) || INITIAL_CONTROLS.textSize;
    const lineGap = Math.max(8, Math.round(fontSize * 0.18));
    const margin = Math.max(42, Math.round(fontSize * 1.12));
    const maxWidth = width * 0.9;

    context.font = `${fontSize}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;
    context.textAlign = 'center';
    context.fillStyle = '#ffffff';
    context.lineJoin = 'round';
    context.strokeStyle = '#000000';
    context.lineWidth = Math.max(3, Math.round(fontSize * 0.12));

    const topLines = wrapLines(context, controls.topText.trim().toUpperCase(), maxWidth);
    topLines.forEach((line, index) => {
        const y = margin + index * (fontSize + lineGap);
        if (controls.outlineEnabled) {
            context.strokeText(line, width / 2, y);
        }
        context.fillText(line, width / 2, y);
    });

    const bottomLines = wrapLines(context, controls.bottomText.trim().toUpperCase(), maxWidth);
    bottomLines
        .slice()
        .reverse()
        .forEach((line, index) => {
            const y = height - margin - index * (fontSize + lineGap);
            if (controls.outlineEnabled) {
                context.strokeText(line, width / 2, y);
            }
            context.fillText(line, width / 2, y);
        });
}

function loadImage(file) {
    return new Promise((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const image = new Image();

        image.onload = () => {
            resolve({ image, objectUrl });
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error('The image could not be loaded.'));
        };

        image.src = objectUrl;
    });
}

export default function useMemeComposer() {
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);
    const imageUrlRef = useRef(null);
    const [controls, setControls] = useState(INITIAL_CONTROLS);
    const [sourceImage, setSourceImage] = useState(null);
    const [status, setStatus] = useState(INITIAL_STATUS);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !sourceImage) {
            return;
        }

        drawMeme(canvas, sourceImage, controls);
    }, [controls, sourceImage]);

    useEffect(() => {
        return () => {
            if (imageUrlRef.current) {
                URL.revokeObjectURL(imageUrlRef.current);
            }
        };
    }, []);

    const setControl = (key, value) => {
        setControls((current) => ({
            ...current,
            [key]: value,
        }));
    };

    const handleFile = async (file) => {
        if (!file) {
            return false;
        }

        if (!ACCEPTED_TYPES.includes(file.type)) {
            setStatus({ tone: 'error', message: 'Only PNG and JPG files are accepted for the stage.' });
            return false;
        }

        if (file.size > MAX_FILE_SIZE) {
            setStatus({ tone: 'error', message: 'That file is too large. Keep it under 5 MB.' });
            return false;
        }

        try {
            const { image, objectUrl } = await loadImage(file);

            if (imageUrlRef.current) {
                URL.revokeObjectURL(imageUrlRef.current);
            }

            imageUrlRef.current = objectUrl;
            setSourceImage(image);
            setStatus({ tone: 'success', message: 'Preview ready. Tweak the text and export whenever you want.' });
            return true;
        } catch (error) {
            setStatus({ tone: 'error', message: error.message });
            return false;
        }
    };

    const openFilePicker = () => {
        fileInputRef.current?.click();
    };

    const exportBlob = () =>
        new Promise((resolve, reject) => {
            const canvas = canvasRef.current;
            if (!canvas || !sourceImage) {
                reject(new Error('Load an image before exporting.'));
                return;
            }

            canvas.toBlob((blob) => {
                if (!blob) {
                    reject(new Error('PNG export failed.'));
                    return;
                }

                resolve(blob);
            }, 'image/png');
        });

    const download = async () => {
        const blob = await exportBlob();
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'meme-riot.png';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
    };

    const reset = () => {
        if (imageUrlRef.current) {
            URL.revokeObjectURL(imageUrlRef.current);
            imageUrlRef.current = null;
        }

        setControls(INITIAL_CONTROLS);
        setSourceImage(null);
        setStatus(INITIAL_STATUS);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (canvas && context) {
            context.clearRect(0, 0, canvas.width, canvas.height);
        }
    };

    return {
        canvasRef,
        fileInputRef,
        controls,
        status,
        canExport: Boolean(sourceImage),
        setControl,
        setStatus,
        handleFile,
        openFilePicker,
        exportBlob,
        download,
        reset,
    };
}