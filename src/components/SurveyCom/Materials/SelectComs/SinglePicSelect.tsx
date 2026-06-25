import { useOutletContext } from 'react-router-dom';
import { useState } from 'react';
import { Radio, Image } from 'antd';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import type { OptionsStatus } from '@/types/editPropsType';
import type { PicTitleDescStatusArr } from '@/types/editPropsType';

interface SinglePicSelectProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function SinglePicSelect(props: SinglePicSelectProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const singlePicStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState<number>(0);

  if (!singlePicStatus || !singlePicStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(singlePicStatus);
  const picOptions = getStringStatus(singlePicStatus.options) as unknown as PicTitleDescStatusArr;

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Radio.Group
        onChange={(e) => !preview && setValue(e.target.value)}
        value={value}
        disabled={preview}
      >
        {picOptions.map((item, index) => (
          <Radio key={index} value={index} style={{ marginBottom: 16, display: 'block' }}>
            <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              {item.value ? (
                <Image
                  src={item.value}
                  alt={item.picTitle}
                  width={120}
                  height={80}
                  style={{ objectFit: 'cover', borderRadius: 4 }}
                  preview={!preview}
                />
              ) : (
                <div
                  style={{
                    width: 120,
                    height: 80,
                    backgroundColor: '#f5f5f5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 4,
                    border: '1px dashed #d9d9d9',
                    color: '#999',
                    fontSize: 12,
                  }}
                >
                  暂无图片
                </div>
              )}
              <span style={{ fontWeight: 500 }}>{item.picTitle}</span>
              {item.picDesc && (
                <span style={{ fontSize: 12, color: '#909399' }}>{item.picDesc}</span>
              )}
            </div>
          </Radio>
        ))}
      </Radio.Group>
    </SurveyQuestionWrapper>
  );
}
