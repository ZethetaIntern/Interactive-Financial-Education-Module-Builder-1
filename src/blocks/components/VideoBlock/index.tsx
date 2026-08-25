import React from 'react';
import { Video as VideoIcon, FileVideo, AlertCircle } from 'lucide-react';
import type { BlockDefinition } from '../../registry';

export interface VideoContent {
  url: string;
  provider: 'auto' | 'youtube' | 'vimeo';
  title: string;
  caption: string;
}

export const parseYouTubeUrl = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const parseVimeoUrl = (url: string): string | null => {
  const match = url.match(/(?:www\.|player\.)?vimeo.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|)(\d+)(?:[a-zA-Z0-9_\-]+)?/i);
  return match ? match[1] : null;
};

export const getVideoEmbedUrl = (url: string, provider: 'auto' | 'youtube' | 'vimeo' = 'auto'): string | null => {
  if (!url) return null;
  
  if (provider === 'youtube' || (provider === 'auto' && (url.includes('youtube.com') || url.includes('youtu.be')))) {
    const id = parseYouTubeUrl(url);
    if (id) return `https://www.youtube.com/embed/${id}`;
  }
  
  if (provider === 'vimeo' || (provider === 'auto' && url.includes('vimeo.com'))) {
    const id = parseVimeoUrl(url);
    if (id) return `https://player.vimeo.com/video/${id}`;
  }
  
  return null;
};

const VideoEditor = ({ content }: { content: unknown; onChange?: (c: unknown) => void }) => {
  const data = content as VideoContent;
  const embedUrl = getVideoEmbedUrl(data.url, data.provider);
  
  if (!data.url) {
    return (
      <div className="border-2 border-dashed border-surface-200 rounded-xl p-8 flex flex-col items-center justify-center text-surface-500 bg-surface-50">
        <FileVideo className="w-8 h-8 mb-3 text-surface-400" />
        <div className="font-medium text-surface-700">Add a Video</div>
        <div className="text-xs mt-1">Paste a YouTube or Vimeo URL in settings</div>
      </div>
    );
  }

  if (!embedUrl) {
    return (
      <div className="border-2 border-dashed border-red-200 rounded-xl p-8 flex flex-col items-center justify-center text-red-500 bg-red-50">
        <AlertCircle className="w-8 h-8 mb-3 text-red-400" />
        <div className="font-medium text-red-700">Invalid Video URL</div>
        <div className="text-xs mt-1">Please enter a valid YouTube or Vimeo URL.</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      <div className="relative pt-[56.25%] w-full bg-surface-100 rounded-lg overflow-hidden">
        <iframe
          src={embedUrl}
          title={data.title || 'Video player'}
          className="absolute top-0 left-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-presentation"
          loading="lazy"
        />
      </div>
      {data.caption && <div className="text-sm text-surface-500 mt-2 text-center">{data.caption}</div>}
    </div>
  );
};

const VideoSettings = ({ content, onChangeContent }: any) => {
  const data = (content as VideoContent) || { url: '', provider: 'auto', title: '', caption: '' };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Video URL</label>
        <input 
          type="text" 
          value={data.url} 
          onChange={(e) => onChangeContent({ ...data, url: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          placeholder="https://www.youtube.com/watch?v=..."
        />
        <div className="text-xs text-surface-500 mt-1">Supports YouTube and Vimeo</div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Provider</label>
        <select 
          value={data.provider}
          onChange={(e) => onChangeContent({ ...data, provider: e.target.value as any })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
        >
          <option value="auto">Auto-detect</option>
          <option value="youtube">YouTube</option>
          <option value="vimeo">Vimeo</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Title</label>
        <input 
          type="text" 
          value={data.title} 
          onChange={(e) => onChangeContent({ ...data, title: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          placeholder="Video title for accessibility"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 mb-1">Caption</label>
        <input 
          type="text" 
          value={data.caption} 
          onChange={(e) => onChangeContent({ ...data, caption: e.target.value })}
          className="w-full p-2 border border-surface-200 rounded-lg text-sm"
          placeholder="Optional caption below the video"
        />
      </div>
    </div>
  );
};

export const videoBlock: BlockDefinition = {
  type: 'video',
  label: 'Video',
  description: 'Embed from YouTube or Vimeo.',
  keywords: ['youtube', 'vimeo', 'embed', 'player'],
  defaultContent: { url: '', provider: 'auto', title: '', caption: '' },
  icon: VideoIcon,
  editor: VideoEditor,
  renderer: VideoEditor,
  settings: VideoSettings,
};
