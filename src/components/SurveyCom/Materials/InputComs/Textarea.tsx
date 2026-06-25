import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface TextareaProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function Textarea(props: TextareaProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const textareaStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!textareaStatus || !textareaStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(textareaStatus);
  const content = textareaStatus.content ? getTextStatus(textareaStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput.TextArea
        placeholder={content || '请输入详细内容'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        rows={4}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
