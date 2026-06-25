import { useOutletContext } from 'react-router-dom';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { useState } from 'react';
import { Button } from 'antd';
import type { OptionsStatus } from '@/types/editPropsType';

interface NPSProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function NPS(props: NPSProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const npsStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState<number | null>(null);

  if (!npsStatus || !npsStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(npsStatus);
  const scores = getStringStatus(npsStatus.options) as string[];

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ color: '#909399', fontSize: '12px' }}>不太可能</span>
        <span style={{ color: '#909399', fontSize: '12px' }}>非常可能</span>
      </div>
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
        {scores.map((score, index) => (
          <Button
            key={index}
            type={value === index ? 'primary' : 'default'}
            shape="circle"
            size="small"
            disabled={preview}
            onClick={() => setValue(index)}
            style={{ minWidth: '32px' }}
          >
            {score}
          </Button>
        ))}
      </div>
      {value !== null && (
        <div style={{ textAlign: 'center', marginTop: '10px', color: '#909399' }}>
          您选择了: {scores[value]} 分
        </div>
      )}
    </SurveyQuestionWrapper>
  );
}
