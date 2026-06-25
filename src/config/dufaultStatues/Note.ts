import { v4 as uuidv4 } from 'uuid';
import type { MaterialType } from '@/config/dufaultStatues/componentMap';
import type { BaseStatus } from '@/types/editPropsType';

export interface NoteStatus {
  type: MaterialType;
  name: string;
  id: string;
  status: BaseStatus;
}

export default function createNoteStatus(): NoteStatus {
  return {
    type: 'note',
    name: 'note',
    id: uuidv4(),
    status: {
      title: {
        id: uuidv4(),
        status: '备注说明',
        isShow: true,
        name: 'title-editor',
      },
      desc: {
        id: uuidv4(),
        status: '这是一段备注说明文字，用于向受访者展示额外信息。',
        isShow: true,
        name: 'desc-editor',
      },
      position: {
        id: uuidv4(),
        currentStatus: 0,
        status: ['左对齐', '居中对齐', '右对齐'],
        isShow: true,
        name: 'position-editor',
      },
      titleSize: {
        id: uuidv4(),
        currentStatus: 0,
        status: ['28', '24', '22', '20', '18', '16'],
        isShow: true,
        name: 'size-editor',
      },
      descSize: {
        id: uuidv4(),
        currentStatus: 0,
        status: ['18', '16', '14', '12', '10'],
        isShow: true,
        name: 'size-editor',
      },
      titleWeight: {
        id: uuidv4(),
        currentStatus: 1,
        status: ['加粗', '正常'],
        isShow: true,
        name: 'weight-editor',
      },
      descWeight: {
        id: uuidv4(),
        currentStatus: 1,
        status: ['加粗', '正常'],
        isShow: true,
        name: 'weight-editor',
      },
      titleItalic: {
        id: uuidv4(),
        currentStatus: 1,
        status: ['斜体', '正常'],
        isShow: true,
        name: 'italic-editor',
      },
      descItalic: {
        id: uuidv4(),
        currentStatus: 1,
        status: ['斜体', '正常'],
        isShow: true,
        name: 'italic-editor',
      },
      titleColor: {
        id: uuidv4(),
        status: '#000',
        isShow: true,
        name: 'color-editor',
      },
      descColor: {
        id: uuidv4(),
        status: '#909399',
        isShow: true,
        name: 'color-editor',
      },
    },
  };
}
