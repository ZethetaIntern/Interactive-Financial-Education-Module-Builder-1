import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { videoBlock, parseYouTubeUrl, parseVimeoUrl, getVideoEmbedUrl } from './index';
import React from 'react';

describe('VideoBlock URL parsing', () => {
  it('parses YouTube standard URLs', () => {
    expect(parseYouTubeUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('parses YouTube short URLs', () => {
    expect(parseYouTubeUrl('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('parses YouTube Shorts URLs', () => {
    expect(parseYouTubeUrl('https://www.youtube.com/shorts/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('parses Vimeo URLs', () => {
    expect(parseVimeoUrl('https://vimeo.com/76979871')).toBe('76979871');
  });

  it('generates correct embed URLs', () => {
    expect(getVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ', 'auto')).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    expect(getVideoEmbedUrl('https://vimeo.com/76979871', 'auto')).toBe('https://player.vimeo.com/video/76979871');
    expect(getVideoEmbedUrl('invalid', 'auto')).toBeNull();
  });
});

describe('VideoBlock Component', () => {
  it('renders placeholder when url is empty', () => {
    const Editor = videoBlock.editor;
    render(<Editor content={{ url: '' }} onChange={() => {}} />);
    expect(screen.getByText('Add a Video')).toBeDefined();
  });

  it('renders error state for invalid URL', () => {
    const Editor = videoBlock.editor;
    render(<Editor content={{ url: 'invalid-url', provider: 'auto' }} onChange={() => {}} />);
    expect(screen.getByText('Invalid Video URL')).toBeDefined();
  });

  it('renders iframe for valid URL', () => {
    const Editor = videoBlock.editor;
    const content = { url: 'https://youtu.be/dQw4w9WgXcQ', provider: 'auto', title: 'Test Video', caption: 'Test Caption' };
    render(<Editor content={content} onChange={() => {}} />);
    
    const iframe = screen.getByTitle('Test Video') as HTMLIFrameElement;
    expect(iframe).toBeDefined();
    expect(iframe.src).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    expect(screen.getByText('Test Caption')).toBeDefined();
  });
});
