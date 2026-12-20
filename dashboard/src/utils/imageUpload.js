/**
 * Compresses an uploaded image file client-side using HTML5 Canvas
 * and returns a compact Base64 Data URL (no bucket/cloud storage required).
 */
export const compressImageToDataUrl = (
  file,
  { maxWidth = 900, maxHeight = 900, quality = 0.78 } = {}
) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const outputType =
          file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outputType, quality);

        if (dataUrl.length > 500000) {
          // Try stronger compression if still large
          const compactUrl = canvas.toDataURL('image/jpeg', 0.55);
          if (compactUrl.length > 600000) {
            reject(
              new Error(
                'Image is too large even after compression. Please use a smaller image.'
              )
            );
            return;
          }
          resolve(compactUrl);
          return;
        }

        resolve(dataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
};
