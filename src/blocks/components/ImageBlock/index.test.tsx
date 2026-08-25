import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { imageBlock } from './index';

// Mock FileReader
const mockFileReader = {
  readAsDataURL: vi.fn(),
  onload: null as any,
  onerror: null as any,
};
vi.stubGlobal('FileReader', vi.fn(() => mockFileReader));

describe('ImageBlock', () => {
  it('has correct block definition', () => {
    expect(imageBlock.type).toBe('image');
    expect(imageBlock.defaultContent).toEqual({ src: '', alt: '', caption: '', width: 'full', alignment: 'center' });
  });

  it('renders upload placeholder when src is empty', () => {
    const Editor = imageBlock.editor;
    render(<Editor content={{ src: '' }} onChange={() => {}} />);
    expect(screen.getByText('Add an image')).toBeDefined();
  });

  it('renders image when src is provided', () => {
    const Editor = imageBlock.editor;
    const content = { src: 'data:image/png;base64,test', alt: 'Test Image', caption: 'Test Caption', alignment: 'center', width: 'full' };
    render(<Editor content={content} onChange={() => {}} />);
    
    const img = screen.getByAltText('Test Image') as HTMLImageElement;
    expect(img).toBeDefined();
    expect(img.src).toBe('data:image/png;base64,test');
    expect(screen.getByText('Test Caption')).toBeDefined();
  });

  it('shows missing alt text warning', () => {
    const Editor = imageBlock.editor;
    const content = { src: 'data:image/png;base64,test', alt: '', caption: '', alignment: 'center', width: 'full' };
    render(<Editor content={content} onChange={() => {}} />);
    
    expect(screen.getByText('Missing alt text')).toBeDefined();
  });
});
