import { useOutletContext } from 'react-router-dom';
import { useState } from 'react';
import { Checkbox, Image } from 'antd';
import { getStringStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import type { OptionsStatus, PicTitleDescStatusArr } from '@/types/editPropsType';

interface MultiPicSelectProps {
  status?: OptionsStatus;
  preview?: boolean;
}

export default function MultiPicSelect(props: MultiPicSelectProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as OptionsStatus | undefined;
  const multiPicStatus: OptionsStatus | undefined = props.status || outletContext;
  const [value, setValue] = useState<number[]>([]);

  if (!multiPicStatus || !multiPicStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(multiPicStatus);
  const picOptions = getStringStatus(multiPicStatus.options) as unknown as PicTitleDescStatusArr;

  const handleChange = (checkedValues: number[]) => {
    setValue(checkedValues);
  };

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <Checkbox.Group onChange={handleChange} value={value} disabled={preview}>
        {picOptions.map((item, index) => (
          <Checkbox key={index} value={index} style={{ marginBottom: 16, display: 'block' }}>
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
          </Checkbox>
        ))}
      </Checkbox.Group>
    </SurveyQuestionWrapper>
  );
}
