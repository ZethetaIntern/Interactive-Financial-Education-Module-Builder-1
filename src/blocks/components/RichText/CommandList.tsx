import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { blockRegistry } from '../../registry';

export const CommandList = forwardRef((props: any, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  const upHandler = () => {
    setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
  };

  const downHandler = () => {
    setSelectedIndex((selectedIndex + 1) % props.items.length);
  };

  const enterHandler = () => {
    selectItem(selectedIndex);
  };

  useEffect(() => setSelectedIndex(0), [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: any) => {
      if (event.key === 'ArrowUp') {
        upHandler();
        return true;
      }
      if (event.key === 'ArrowDown') {
        downHandler();
        return true;
      }
      if (event.key === 'Enter') {
        enterHandler();
        return true;
      }
      return false;
    },
  }));

  return (
    <div className="bg-white rounded-lg shadow-elevated border border-surface-200 overflow-hidden w-64 max-h-80 overflow-y-auto">
      {props.items.length ? (
        props.items.map((item: any, index: number) => {
          const Icon = item.icon;
          return (
            <button
              className={`flex items-center w-full px-3 py-2 text-sm text-left transition-colors ${
                index === selectedIndex ? 'bg-primary-50 text-primary-900' : 'text-surface-700 hover:bg-surface-50'
              }`}
              key={index}
              onClick={() => selectItem(index)}
            >
              <Icon className="w-4 h-4 mr-3 text-surface-400" />
              <div>
                <div className="font-medium">{item.label}</div>
                <div className="text-xs text-surface-500">{item.description}</div>
              </div>
            </button>
          );
        })
      ) : (
        <div className="p-3 text-sm text-surface-500">No results found</div>
      )}
    </div>
  );
});

CommandList.displayName = 'CommandList';
