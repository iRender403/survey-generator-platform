import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface EmailInputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function EmailInput(props: EmailInputProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const emailStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!emailStatus || !emailStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(emailStatus);
  const content = emailStatus.content ? getTextStatus(emailStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput
        type="email"
        placeholder={content || '请输入邮箱地址'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
