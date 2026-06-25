import { v4 as uuidv4 } from 'uuid';
import type { MaterialType } from '@/config/dufaultStatues/componentMap';
import type { OptionsStatus } from '@/types/editPropsType';

export interface NPSStatus {
  type: MaterialType;
  name: string;
  id: string;
  status: OptionsStatus;
}

export default function createNPSStatus(): NPSStatus {
  return {
    type: 'nps',
    name: 'nps',
    id: uuidv4(),
    status: {
      title: {
        id: uuidv4(),
        status: 'NPS默认标题',
        isShow: true,
        name: 'title-editor',
      },
      desc: {
        id: uuidv4(),
        status: '您有多大可能向朋友推荐我们的产品？',
        isShow: true,
        name: 'desc-editor',
      },
      options: {
        id: uuidv4(),
        status: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        currentStatus: 0,
        isShow: true,
        name: 'options-editor',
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
