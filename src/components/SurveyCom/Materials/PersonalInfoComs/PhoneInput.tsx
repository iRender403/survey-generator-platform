import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface PhoneInputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function PhoneInput(props: PhoneInputProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const phoneStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!phoneStatus || !phoneStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(phoneStatus);
  const content = phoneStatus.content ? getTextStatus(phoneStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput
        placeholder={content || '请输入手机号码'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        maxLength={11}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
