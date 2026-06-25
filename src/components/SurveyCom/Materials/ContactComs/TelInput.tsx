import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface TelInputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function TelInput(props: TelInputProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const telStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!telStatus || !telStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(telStatus);
  const content = telStatus.content ? getTextStatus(telStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput
        placeholder={content || '请输入固定电话号码'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
