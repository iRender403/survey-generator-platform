import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';

interface AddressProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function Address(props: AddressProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const addressStatus: InputStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState('');

  if (!addressStatus || !addressStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(addressStatus);
  const content = addressStatus.content ? getTextStatus(addressStatus.content) : '';

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput
        placeholder={content || '请输入详细地址'}
        value={value}
        onChange={(e) => !preview && setValue(e.target.value)}
        disabled={preview}
        style={{ width: '100%' }}
      />
    </SurveyQuestionWrapper>
  );
}
