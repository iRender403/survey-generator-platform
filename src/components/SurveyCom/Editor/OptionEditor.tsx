import { Button, Input } from 'antd';
import { PlusOutlined, MinusCircleOutlined, HolderOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { UpdateStatusContext } from '@/views/MaterialView/Layout';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface OptionEditorProps {
  type: string;
  status: any;
  onUpdate?: (type: string, value: string[]) => void;
}

interface SortableItemProps {
  id: string;
  option: string;
  index: number;
  onUpdate: (index: number, value: string) => void;
  onRemove: (index: number) => void;
}

function SortableItem({ id, option, index, onUpdate, onRemove }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={{ ...style, display: 'flex', alignItems: 'center', marginBottom: 12 }}>
      <HolderOutlined
        {...listeners}
        {...attributes}
        style={{ color: '#999', fontSize: 16, cursor: 'grab', marginRight: 8 }}
      />
      <Input
        value={option}
        style={{ flex: 1, marginRight: 8 }}
        onChange={(e) => onUpdate(index, e.target.value)}
      />
      <MinusCircleOutlined
        onClick={() => onRemove(index)}
        style={{ color: '#ff4d4f', fontSize: 20, cursor: 'pointer' }}
      />
    </div>
  );
}

export default function OptionEditor(props: OptionEditorProps) {
  const { type, status, onUpdate } = props;
  const options = [...status.status];
  const updateStatus = useContext(UpdateStatusContext);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const updateOptions = (newOptions: string[]) => {
    if (onUpdate) {
      onUpdate(type, newOptions);
    } else if (updateStatus) {
      updateStatus(type, newOptions);
    }
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = Number(active.id);
    const newIndex = Number(over.id);
    const reordered = arrayMove(options, oldIndex, newIndex);
    updateOptions(reordered);
  };

  const handleOptionUpdate = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    updateOptions(newOptions);
  };

  const handleOptionRemove = (index: number) => {
    updateOptions(options.filter((_, i) => i !== index));
  };

  const itemIds = options.map((_, i) => String(i));

  return (
    <div>
      {/* 标题和添加按钮*/}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: 16, fontWeight: 'bold', marginRight: 8 }}>题目选项</span>
        <Button
          type="primary"
          shape="circle"
          icon={<PlusOutlined />}
          onClick={() => updateOptions([...options, '新建选项'])}
          size="small"
        />
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {options.map((option, index) => (
            <SortableItem
              key={String(index)}
              id={String(index)}
              option={option}
              index={index}
              onUpdate={handleOptionUpdate}
              onRemove={handleOptionRemove}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}
