import React from 'react';
import type { DragEndEvent } from '@dnd-kit/core';
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useEditorStore } from '../../store';
import { EmptyState } from './EmptyState';
import { BlockWrapper } from './BlockWrapper';

export const EditorCanvas: React.FC = () => {
  const document = useEditorStore(state => state.document);
  const selectBlock = useEditorStore(state => state.selectBlock);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  if (!document) return null;

  if (document.blocks.length === 0) {
    return <EmptyState />;
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = document.blocks.findIndex(b => b.id === active.id);
      const newIndex = document.blocks.findIndex(b => b.id === over.id);
      
      useEditorStore.getState().moveBlock(active.id as string, newIndex);
    }
  };

  return (
    <div 
      className="max-w-3xl mx-auto py-12 px-12 pb-32 min-h-full"
      onClick={() => selectBlock(null)}
    >
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={document.blocks.map(b => b.id)}
          strategy={verticalListSortingStrategy}
        >
          {document.blocks.map((block, index) => (
            <BlockWrapper key={block.id} block={block} index={index} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};
