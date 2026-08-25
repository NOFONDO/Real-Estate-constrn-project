import { useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import api from '../../services/api';

// Uploads images to Cloudinary via the backend and returns [{url, publicId}].
export default function ImageUploader({ images = [], onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append('images', f));
      const { data } = await api.post('/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange([...images, ...data.data]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeImage = (idx) => onChange(images.filter((_, i) => i !== idx));

  return (
    <div>
      <label className="flex items-center gap-2 text-sm border border-dashed border-stone-300 rounded-sm px-4 py-3 cursor-pointer hover:border-forest-500 w-fit">
        <UploadCloud size={16} /> {uploading ? 'Uploading...' : 'Upload images'}
        <input type="file" accept="image/*" multiple hidden onChange={handleFiles} disabled={uploading} />
      </label>
      {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-3">
          {images.map((img, i) => (
            <div key={img.publicId || img.url || i} className="relative w-20 h-20 rounded-sm overflow-hidden bg-stone-100">
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
