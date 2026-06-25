import { useOutletContext } from 'react-router-dom';
import { getStringStatus, getCurrentStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import type { OptionsStatus } from '@/types/editPropsType';

interface DatePickerProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function DatePicker(props: DatePickerProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const datePickerStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState<any>(null);

  if (!datePickerStatus || !datePickerStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(datePickerStatus);
  const options = getStringStatus(datePickerStatus.options) as string[];
  const showTime = options[1] === '日期+时间' && getCurrentStatus(datePickerStatus.options) === 1;

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntDatePicker
        showTime={showTime}
        value={value}
        onChange={setValue}
        disabled={preview}
        style={{ width: '100%' }}
        placeholder={style.desc}
      />
    </SurveyQuestionWrapper>
  );
}
