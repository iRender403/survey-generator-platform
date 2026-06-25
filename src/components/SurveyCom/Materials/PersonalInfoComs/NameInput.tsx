import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface NameInputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function NameInput(props: NameInputProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const nameStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!nameStatus || !nameStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(nameStatus);
  const content = nameStatus.content ? getTextStatus(nameStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput
        placeholder={content || '请输入您的姓名'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
