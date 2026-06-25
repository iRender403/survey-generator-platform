import { getTextStatus, getCurrentStatus, getStringStatusByCurrentStatus } from '@/utils';
import type { BaseStatus } from '@/types/editPropsType';

export interface ComputedStyle {
  title: string;
  desc: string;
  position: 'left' | 'center' | 'right';
  titleSize: string;
  descSize: string;
  titleWeight: number;
  descWeight: number;
  titleItalic: number;
  descItalic: number;
  titleColor: string;
  descColor: string;
}

const positionMap: Record<number, 'left' | 'center' | 'right'> = {
  0: 'left',
  1: 'center',
  2: 'right',
};

/**
 * 从 BaseStatus 中提取所有计算后的样式值
 * 消除每个 material 组件中重复的 30 行 computedState 逻辑
 *
 * 注意：这里没有用 useMemo，因为：
 * 1. status 来自 Redux store，每次更新引用都会变，memo 基本命中不了
 * 2. 计算量极小（只是字段取值 + map 查找），useMemo 本身的开销反而更大
 */
export function useComputedStyle(status: BaseStatus | null | undefined): ComputedStyle {
  if (!status) {
    return defaultComputedStyle;
  }

  return {
    title: status.title ? getTextStatus(status.title) : '',
    desc: status.desc ? getTextStatus(status.desc) : '',
    position: status.position ? positionMap[getCurrentStatus(status.position)] ?? 'left' : 'left',
    titleSize: status.titleSize ? String(getStringStatusByCurrentStatus(status.titleSize) ?? '20') : '20',
    descSize: status.descSize ? String(getStringStatusByCurrentStatus(status.descSize) ?? '14') : '14',
    titleWeight: status.titleWeight ? getCurrentStatus(status.titleWeight) : 1,
    descWeight: status.descWeight ? getCurrentStatus(status.descWeight) : 1,
    titleItalic: status.titleItalic ? getCurrentStatus(status.titleItalic) : 1,
    descItalic: status.descItalic ? getCurrentStatus(status.descItalic) : 1,
    titleColor: status.titleColor ? getTextStatus(status.titleColor) : '#000',
    descColor: status.descColor ? getTextStatus(status.descColor) : '#606266',
  };
}

const defaultComputedStyle: ComputedStyle = {
  title: '',
  desc: '',
  position: 'left',
  titleSize: '20',
  descSize: '14',
  titleWeight: 1,
  descWeight: 1,
  titleItalic: 1,
  descItalic: 1,
  titleColor: '#000',
  descColor: '#606266',
};
