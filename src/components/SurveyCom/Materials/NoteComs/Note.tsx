import { useOutletContext } from 'react-router-dom';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import type { BaseStatus } from '@/types/editPropsType';

interface NoteProps {
  status?: BaseStatus;
  preview?: boolean;
}

export default function Note(props: NoteProps) {
  const outletContext = useOutletContext() as BaseStatus | undefined;
  const noteStatus: BaseStatus | undefined = props.status || outletContext;

  if (!noteStatus || !noteStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(noteStatus);

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <div
        style={{
          padding: '16px',
          backgroundColor: '#f5f7fa',
          borderRadius: '8px',
          border: '1px solid #e4e7ed',
          color: '#606266',
          lineHeight: 1.8,
          fontSize: '14px',
        }}
      >
        {style.desc}
      </div>
    </SurveyQuestionWrapper>
  );
}
