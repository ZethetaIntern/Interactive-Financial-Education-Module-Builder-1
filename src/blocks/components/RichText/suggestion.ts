import { ReactRenderer } from '@tiptap/react';
import tippy from 'tippy.js';
import { CommandList } from './CommandList';
import { blockRegistry } from '../../registry';
import type { BlockType } from '../../../types';

export const suggestion = (addBlock: (type: BlockType, index?: number) => void) => ({
  char: '/',
  command: ({ editor, range, props }: any) => {
    props.command({ editor, range });
  },
  items: ({ query }: { query: string }) => {
    return Object.values(blockRegistry)
      .filter((item) => 
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase()))
      )
      .slice(0, 10)
      .map(item => ({
        ...item,
        command: ({ editor, range }: any) => {
          editor.chain().focus().deleteRange(range).run();
          addBlock(item.type);
        }
      }));
  },

  render: () => {
    let component: any;
    let popup: any;

    return {
      onStart: (props: any) => {
        component = new ReactRenderer(CommandList, {
          props,
          editor: props.editor,
        });

        if (!props.clientRect) {
          return;
        }

        popup = tippy('body', {
          getReferenceClientRect: props.clientRect,
          appendTo: () => document.body,
          content: component.element,
          showOnCreate: true,
          interactive: true,
          trigger: 'manual',
          placement: 'bottom-start',
        });
      },

      onUpdate(props: any) {
        component.updateProps(props);

        if (!props.clientRect) {
          return;
        }

        popup[0].setProps({
          getReferenceClientRect: props.clientRect,
        });
      },

      onKeyDown(props: any) {
        if (props.event.key === 'Escape') {
          popup[0].hide();
          return true;
        }

        return component.ref?.onKeyDown(props);
      },

      onExit() {
        popup[0].destroy();
        component.destroy();
      },
    };
  },
});
