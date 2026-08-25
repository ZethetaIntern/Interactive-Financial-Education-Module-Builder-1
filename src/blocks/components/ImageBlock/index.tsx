import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Upload, AlertCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';

export interface ImageContent {
  src: string;
  alt: string;
  caption: string;
  alignment: 'left' | 'center' | 'right';
  width: 'compact' | 'standard' | 'full';
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

const handleFileUpload = (
  file: File, 
  onSuccess: (dataUrl: string) => void,
  onError: (msg: string) => void
) => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    onError('Image must be PNG, JPG, WebP, or SVG.');
    return;
  }
  if (file.size > MAX_FILE_SIZE) {
    onError('Image size must be less than 5 MB.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    if (e.target?.result) {
      onSuccess(e.target.result as string);
    }
  };
  reader.onerror = () => {
    onError('Failed to read file.');
  };
  reader.readAsDataURL(file);
};

const ImageEditor = ({ content, onChange }: { content: unknown; onChange?: (c: unknown) => void }) => {
  const data = content as ImageContent;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    handleFileUpload(
      file, 
      (src) => onChange && onChange({ ...data, src }),
      (msg) => setError(msg)
    );
  };

  if (!data.src) {
    return (
      <div 
        className="border-2 border-dashed border-surface-200 rounded-xl p-8 flex flex-col items-center justify-center text-surface-500 bg-surface-50 hover:bg-surface-100 transition-colors cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept={ALLOWED_TYPES.join(',')}
          onChange={onFileChange} 
        />
        <Upload className="w-8 h-8 mb-3 text-surface-400" />
        <div className="font-medium text-surface-700">Add an image</div>
        <div className="text-xs mt-1">[ Upload Image ]</div>
        {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
      </div>
    );
  }

  const getWidthClass = () => {
    switch (data.width) {
      case 'compact': return 'max-w-md';
      case 'full': return 'w-full';
      case 'standard':
      default: return 'max-w-2xl';
    }
  };

  const getAlignClass = () => {
    switch (data.alignment) {
      case 'left': return 'items-start';
      case 'right': return 'items-end';
      case 'center':
      default: return 'items-center';
    }
  };

  return (
    <div className={`flex flex-col w-full ${getAlignClass()}`}>
      <div className={`relative group ${getWidthClass()}`}>
        <img src={data.src} alt={data.alt} className="rounded-lg object-contain w-full" loading="lazy" />
        
        {(!data.alt || data.alt.trim() === '') && (
          <div className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 p-2 rounded flex items-center gap-2 text-xs font-medium border border-yellow-200 shadow-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Missing alt text</span>
          </div>
        )}
      </div>
      {data.caption && <div className="text-sm text-surface-500 mt-2 text-center">{data.caption}</div>}
    </div>
  );
};

const ImageSettings = ({ content, onChangeContent }: any) => {
  const data = (content as ImageContent) || { src: '', alt: '', caption: '', alignment: 'center', width: 'full' };
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    handleFileUpload(
      file, 
      (src) => onChangeContent({ ...data, src }),
      (msg) => setError(msg)
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Image</label>
        {data.src ? (
          <div className="space-y-2">
            <div className="flex gap-2">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-1 px-2 text-sm bg-surface-100 hover:bg-surface-200 rounded border border-surface-200"
              >
                Change Image
              </button>
              <button 
                onClick={() => onChangeContent({ ...data, src: '' })}
                className="py-1 px-2 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded border border-red-100"
              >
                Remove Image
              </button>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2 px-3 text-sm bg-surface-100 hover:bg-surface-200 rounded border border-surface-200 flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" /> Upload Image
          </button>
        )}
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept={ALLOWED_TYPES.join(',')}
          onChange={onFileChange} 
        />
        {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
      </div>

      <div className="pt-2 border-t border-surface-200">
        <label className="block text-sm font-medium text-surface-700 mb-1">Image URL</label>
        <input 
          type="text" 
          value={data.src.startsWith('data:') ? '' : data.src}
          placeholder={data.src.startsWith('data:') ? 'Using uploaded image' : 'https://...'}
          onChange={(e) => onChangeContent({ ...data, src: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          disabled={data.src.startsWith('data:')}
        />
      </div>

      <div className="pt-2 border-t border-surface-200">
        <label className="block text-sm font-medium text-surface-700 mb-1 flex justify-between items-center">
          Alt Text
          {(!data.alt || data.alt.trim() === '') && <AlertCircle className="w-4 h-4 text-yellow-500" />}
        </label>
        <input 
          type="text" 
          value={data.alt} 
          onChange={(e) => onChangeContent({ ...data, alt: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          placeholder="Describe the image for screen readers"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Caption</label>
        <input 
          type="text" 
          value={data.caption} 
          onChange={(e) => onChangeContent({ ...data, caption: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          placeholder="Optional caption below the image"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Alignment</label>
        <div className="flex bg-surface-100 rounded-lg p-1">
          {['left', 'center', 'right'].map(align => (
            <button
              key={align}
              onClick={() => onChangeContent({ ...data, alignment: align })}
              className={`flex-1 py-1 px-2 text-xs font-medium rounded capitalize ${data.alignment === align ? 'bg-white shadow-sm text-surface-900' : 'text-surface-500 hover:text-surface-700'}`}
            >
              {align}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Width</label>
        <select 
          value={data.width}
          onChange={(e) => onChangeContent({ ...data, width: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
        >
          <option value="compact">Compact</option>
          <option value="standard">Standard</option>
          <option value="full">Full Width</option>
        </select>
      </div>
    </div>
  );
};

export const imageBlock: BlockDefinition = {
  type: 'image',
  label: 'Image',
  description: 'Upload or link an image.',
  keywords: ['picture', 'photo', 'img'],
  defaultContent: { src: '', alt: '', caption: '', alignment: 'center', width: 'full' },
  icon: ImageIcon,
  editor: ImageEditor,
  renderer: ImageEditor,
  settings: ImageSettings,
};
