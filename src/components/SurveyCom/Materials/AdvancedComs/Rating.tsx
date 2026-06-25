import { useOutletContext } from 'react-router-dom';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Rate } from 'antd';
import type { OptionsStatus } from '@/types/editPropsType';

interface RatingProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function Rating(props: RatingProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const ratingStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState(0);

  if (!ratingStatus || !ratingStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(ratingStatus);
  const options = getStringStatus(ratingStatus.options) as string[];
  const maxStars = options.length;

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Rate
        count={maxStars}
        value={value}
        onChange={setValue}
        disabled={preview}
        tooltips={options}
      />
      {value > 0 && (
        <span style={{ marginLeft: '12px', color: '#909399' }}>
          {options[value - 1]}
        </span>
      )}
    </SurveyQuestionWrapper>
  );
}
