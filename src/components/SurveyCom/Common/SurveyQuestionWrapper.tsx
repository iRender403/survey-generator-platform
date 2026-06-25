import type { ReactNode } from 'react';
import type { ComputedStyle } from '@/hooks/useComputedStyle';
import MaterialsHeader from './MaterialsHeader';

interface SurveyQuestionWrapperProps {
  computedStyle: ComputedStyle;
  children?: ReactNode;
}

/**
 * 共享的调查问题外层容器
 * 统一处理位置对齐 和 MaterialHeader 渲染
 * 消除每个 material 组件中重复的 wrapper div + MaterialHeader 模式
 */
export default function SurveyQuestionWrapper({ computedStyle, children }: SurveyQuestionWrapperProps) {
  return (
    <div style={{ textAlign: computedStyle.position }}>
      <MaterialsHeader
        title={computedStyle.title}
        desc={computedStyle.desc}
        titleSize={computedStyle.titleSize}
        descSize={computedStyle.descSize}
        titleWeight={computedStyle.titleWeight}
        descWeight={computedStyle.descWeight}
        titleItalic={computedStyle.titleItalic}
        descItalic={computedStyle.descItalic}
        titleColor={computedStyle.titleColor}
        descColor={computedStyle.descColor}
      />
      {children && <div style={{ paddingTop: '10px' }}>{children}</div>}
    </div>
  );
}
