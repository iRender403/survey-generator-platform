import { useOutletContext } from 'react-router-dom';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Radio } from 'antd';
import type { OptionsStatus } from '@/types/editPropsType';

export default function SingleSelect(props: { status?: OptionsStatus; preview?: boolean }) {
  const { preview } = props;
  const singleSelectStatues: OptionsStatus = props.status || useOutletContext();
  const [value, setValue] = useState(0);

  const style = useComputedStyle(singleSelectStatues);
  const options = getStringStatus(singleSelectStatues.options) as string[];

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Radio.Group onChange={(e) => setValue(e.target.value)} value={value} disabled={preview}>
        {options.map((item, index) => (
          <Radio key={index} value={item}>
            {typeof item === 'string' ? item : JSON.stringify(item)}
          </Radio>
        ))}
      </Radio.Group>
    </SurveyQuestionWrapper>
  );
}
