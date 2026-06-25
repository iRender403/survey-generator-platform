import { useOutletContext } from 'react-router-dom';
import { getTextStatus } from '@/utils';
import { useComputedStyle } from '@/hooks/useComputedStyle';
import SurveyQuestionWrapper from '../../Common/SurveyQuestionWrapper';
import { Input as AntInput } from 'antd';
import type { InputStatus } from '@/types/editPropsType';
import { useAppDispatch } from '@/redux/hooks';
import { setContent } from '@/redux/schemaSlice';

interface InputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function Input(props: InputProps) {
  const { preview } = props;
  const outletContext = useOutletContext() as InputStatus | undefined;
  const inputStatus: InputStatus | undefined = props.status || outletContext;
  const dispatch = useAppDispatch();

  if (!inputStatus || !inputStatus.title) {
    return <div>加载中...</div>;
  }

  const style = useComputedStyle(inputStatus);
  const content = inputStatus.content ? getTextStatus(inputStatus.content) : '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (preview) return;
    dispatch(setContent(e.target.value));
  };

  return (
    <SurveyQuestionWrapper computedStyle={style}>
      <AntInput placeholder={content} onChange={handleChange} style={{ width: '100%' }} />
    </SurveyQuestionWrapper>
  );
}
