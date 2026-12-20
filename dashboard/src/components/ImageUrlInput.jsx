import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Link as LinkIcon,
  Trash2,
  Upload,
} from 'lucide-react';
import { compressImageToDataUrl } from '../utils/imageUpload';
import { FALLBACK_IMAGE, isValidImageUrl } from '../utils/validators';

export default function ImageUrlInput({
  label = 'Image URL or Upload',
  value = '',
  onChange,
  required = false,
  placeholder = 'https://example.com/image.jpg',
}) {
  const [loadError, setLoadError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    setLoadError(false);
  }, [value]);

  const isDataUrl = typeof value === 'string' && value.startsWith('data:image/');
  const validSyntax = !value || isValidImageUrl(value);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setUploadError(err.message || 'Failed to process image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-dark-text">
          {label} {required && <span className="text-red-500">*</span>}
        </label>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-light text-primary hover:bg-primary hover:text-white text-xs font-semibold transition-colors disabled:opacity-60"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>{uploading ? 'Processing...' : 'Upload Image'}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {isDataUrl ? (
        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 text-xs">
          <span className="font-medium text-emerald-700">
            Uploaded image ({Math.round(value.length / 1024)} KB)
          </span>
          <button
            type="button"
            onClick={() => onChange('')}
            className="inline-flex items-center gap-1 text-red-500 hover:text-red-600 font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </button>
        </div>
      ) : (
        <div className="relative">
          <LinkIcon className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="url"
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
              !validSyntax
                ? 'border-red-400 focus:border-red-500'
                : 'border-slate-200 focus:border-primary'
            }`}
          />
        </div>
      )}

      {uploadError && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{uploadError}</span>
        </p>
      )}

      {!validSyntax && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Please enter a valid http:// or https:// image URL, or upload an image.</span>
        </p>
      )}

      {value && validSyntax && (
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <img
            src={loadError ? FALLBACK_IMAGE : value}
            alt="Preview"
            onError={() => setLoadError(true)}
            className="w-16 h-16 rounded-lg object-cover bg-white border border-slate-200 shrink-0"
          />
          <div className="text-xs">
            {loadError ? (
              <span className="text-amber-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Could not load preview (fallback shown). Check URL.
              </span>
            ) : (
              <span className="text-emerald-600 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Image preview ready
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
