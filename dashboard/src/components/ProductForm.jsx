import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import ImageUrlInput from './ImageUrlInput';
import { compressImageToDataUrl } from '../utils/imageUpload';
import { isValidImageUrl, slugify } from '../utils/validators';

export default function ProductForm({
  initialData = null,
  categories = [],
  onSubmit,
  submitLabel = 'Save Product',
}) {
  const [form, setForm] = useState({
    name: '',
    slug: '',
    categoryId: '',
    shortDescription: '',
    description: '',
    imageUrl: '',
    galleryImages: [],
    price: '',
    discountPrice: '',
    featuresText: '',
    filtrationStages: '7 Stages',
    warranty: '1 Year Comprehensive',
    isActive: true,
    isFeatured: false,
    displayOrder: 1,
    specsList: [{ key: 'Capacity', value: '10 Litres' }],
  });

  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [galleryUploading, setGalleryUploading] = useState(false);
  const galleryFileRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!initialData) return;
    const specsObj = initialData.specifications || {};
    const specsList = Object.entries(specsObj).map(([key, value]) => ({
      key,
      value: String(value),
    }));
    setForm({
      name: initialData.name || '',
      slug: initialData.slug || '',
      categoryId: initialData.categoryId || '',
      shortDescription: initialData.shortDescription || '',
      description: initialData.description || '',
      imageUrl: initialData.imageUrl || '',
      galleryImages: Array.isArray(initialData.galleryImages)
        ? initialData.galleryImages
        : [],
      price: initialData.price ?? '',
      discountPrice: initialData.discountPrice ?? '',
      featuresText: Array.isArray(initialData.features)
        ? initialData.features.join('\n')
        : '',
      filtrationStages: initialData.filtrationStages || '',
      warranty: initialData.warranty || '',
      isActive: initialData.isActive ?? true,
      isFeatured: initialData.isFeatured ?? false,
      displayOrder: initialData.displayOrder ?? 1,
      specsList: specsList.length > 0 ? specsList : [{ key: '', value: '' }],
    });
  }, [initialData]);

  const handleNameChange = (val) => {
    setForm((prev) => ({
      ...prev,
      name: val,
      slug: initialData ? prev.slug : slugify(val),
    }));
  };

  const addGalleryUrl = () => {
    const trimmed = newGalleryUrl.trim();
    if (!trimmed) return;
    if (!isValidImageUrl(trimmed)) {
      setError('Gallery image must be a valid http:// or https:// URL.');
      return;
    }
    setError('');
    setForm((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, trimmed],
    }));
    setNewGalleryUrl('');
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setError('');
    setGalleryUploading(true);
    try {
      const uploadedUrls = [];
      for (const file of files) {
        const dataUrl = await compressImageToDataUrl(file, {
          maxWidth: 720,
          maxHeight: 720,
          quality: 0.72,
        });
        uploadedUrls.push(dataUrl);
      }
      setForm((prev) => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...uploadedUrls],
      }));
    } catch (err) {
      setError(err.message || 'Failed to upload gallery image.');
    } finally {
      setGalleryUploading(false);
      e.target.value = '';
    }
  };

  const removeGalleryUrl = (idx) => {
    setForm((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== idx),
    }));
  };

  const updateSpec = (idx, field, val) => {
    setForm((prev) => {
      const next = [...prev.specsList];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, specsList: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.name.trim().length < 2) {
      setError('Product name must be at least 2 characters.');
      return;
    }
    if (!form.slug.trim()) {
      setError('Product slug is required.');
      return;
    }
    if (!isValidImageUrl(form.imageUrl)) {
      setError('Please enter a valid primary Product Image URL.');
      return;
    }
    const numericPrice = Number(form.price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setError('Product price must be a valid non-negative number.');
      return;
    }
    const numericDiscount = form.discountPrice === '' ? 0 : Number(form.discountPrice);
    if (Number.isNaN(numericDiscount) || numericDiscount < 0) {
      setError('Discount price must be a valid non-negative number.');
      return;
    }

    const specifications = {};
    form.specsList.forEach((s) => {
      if (s.key.trim() && s.value.trim()) {
        specifications[s.key.trim()] = s.value.trim();
      }
    });

    const payload = {
      name: form.name.trim(),
      slug: slugify(form.slug),
      categoryId: form.categoryId,
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
      galleryImages: form.galleryImages,
      price: numericPrice,
      discountPrice: numericDiscount,
      features: form.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      filtrationStages: form.filtrationStages.trim(),
      warranty: form.warranty.trim(),
      specifications,
      isActive: Boolean(form.isActive),
      isFeatured: Boolean(form.isFeatured),
      displayOrder: Number(form.displayOrder) || 1,
    };

    setSaving(true);
    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">Basic Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., PerfectZone AquaPro RO+UV"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Product Slug *
            </label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
              placeholder="perfectzone-aquapro-ro-uv"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Category
            </label>
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Price (INR) *
            </label>
            <input
              type="number"
              min="0"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Discount Price (Optional)
            </label>
            <input
              type="number"
              min="0"
              value={form.discountPrice}
              onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Short Description *
          </label>
          <input
            type="text"
            required
            maxLength={200}
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
            placeholder="Brief 1-2 line summary for product cards"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Full Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Detailed description of purification stages, capacity, and benefits..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Image URLs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">
          Product Images (External URLs)
        </h2>

        <ImageUrlInput
          label="Primary Product Image URL"
          value={form.imageUrl}
          onChange={(val) => setForm({ ...form, imageUrl: val })}
          required
        />

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between gap-2">
            <label className="block text-xs font-semibold text-dark-text">
              Additional Gallery Images (URLs or Upload)
            </label>
            <button
              type="button"
              onClick={() => galleryFileRef.current?.click()}
              disabled={galleryUploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-light text-primary hover:bg-primary hover:text-white text-xs font-semibold transition-colors disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{galleryUploading ? 'Uploading...' : 'Upload Gallery Images'}</span>
            </button>
            <input
              ref={galleryFileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              className="hidden"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              value={newGalleryUrl}
              onChange={(e) => setNewGalleryUrl(e.target.value)}
              placeholder="https://example.com/gallery-image.jpg"
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={addGalleryUrl}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-primary-light text-primary text-xs font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>

          {form.galleryImages.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {form.galleryImages.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="relative rounded-xl border border-slate-200 p-2 bg-slate-50"
                >
                  <img
                    src={url}
                    alt={`Gallery ${idx + 1}`}
                    className="w-full h-24 object-cover rounded-lg bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => removeGalleryUrl(idx)}
                    className="absolute top-1 right-1 p-1 rounded-full bg-red-500 text-white hover:bg-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Features & Specs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">
          Features, Specifications &amp; Visibility
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Filtration Stages
            </label>
            <input
              type="text"
              value={form.filtrationStages}
              onChange={(e) =>
                setForm({ ...form, filtrationStages: e.target.value })
              }
              placeholder="e.g., 7 Stages (RO + UV + UF)"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Warranty
            </label>
            <input
              type="text"
              value={form.warranty}
              onChange={(e) => setForm({ ...form, warranty: e.target.value })}
              placeholder="e.g., 1 Year Comprehensive"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Display Order
            </label>
            <input
              type="number"
              min="1"
              value={form.displayOrder}
              onChange={(e) =>
                setForm({ ...form, displayOrder: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Product Features (one per line)
          </label>
          <textarea
            rows={4}
            value={form.featuresText}
            onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
            placeholder={'RO + UV Purification\nActive Copper Mineralizer\n10L Storage Tank'}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-dark-text">
              Technical Specifications
            </label>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  specsList: [...prev.specsList, { key: '', value: '' }],
                }))
              }
              className="text-xs font-semibold text-primary hover:underline"
            >
              + Add Spec Row
            </button>
          </div>

          {form.specsList.map((spec, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                placeholder="Spec Name (e.g., Capacity)"
                value={spec.key}
                onChange={(e) => updateSpec(idx, 'key', e.target.value)}
                className="col-span-5 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="Value (e.g., 10 Litres)"
                value={spec.value}
                onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                className="col-span-6 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    specsList: prev.specsList.filter((_, i) => i !== idx),
                  }))
                }
                className="col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg flex justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-dark-text cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 accent-primary"
            />
            <span>Active (Visible on Public Website)</span>
          </label>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-dark-text cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) =>
                setForm({ ...form, isFeatured: e.target.checked })
              }
              className="w-4 h-4 accent-primary"
            />
            <span>Featured Product</span>
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-8 py-3 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold shadow-sm disabled:opacity-60 transition-colors"
        >
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
