import { useOutletContext } from 'react-router-dom';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Checkbox } from 'antd';
import type { OptionsStatus } from '@/types/editPropsType';

interface MultiSelectProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function MultiSelect(props: MultiSelectProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const multiSelectStatues = props.status || outletContext;
  const [value, setValue] = useState<number[]>([]);

  if (!multiSelectStatues || !multiSelectStatues.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(multiSelectStatues);
  const options = getStringStatus(multiSelectStatues.options) as string[];

  const handleChange = (checkedValues: number[]) => {
    setValue(checkedValues);
  };

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Checkbox.Group onChange={handleChange} value={value} disabled={preview}>
        {options.map((item, index) => (
          <Checkbox key={index} value={index}>
            {typeof item === 'string' ? item : JSON.stringify(item)}
          </Checkbox>
        ))}
      </Checkbox.Group>
    </SurveyQuestionWrapper>
  );
}
