import { useOutletContext } from 'react-router-dom';
import { useState } from 'react';
import { Select } from 'antd';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import type { OptionsStatus } from '@/types/editPropsType';

interface OptionSelectProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function OptionSelect(props: OptionSelectProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const optionStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState<string | undefined>(undefined);

  if (!optionStatus || !optionStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(optionStatus);
  const options = getStringStatus(optionStatus.options) as string[];

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Select
        value={value}
        onChange={(val) => !preview && setValue(val)}
        disabled={preview}
        placeholder="请选择"
        style={{ width: '100%', maxWidth: 400 }}
        options={options.map((opt, index) => ({
          label: typeof opt === 'string' ? opt : String(opt),
          value: typeof opt === 'string' ? opt : String(opt),
        }))}
      />
    </SurveyQuestionWrapper>
  );
}
