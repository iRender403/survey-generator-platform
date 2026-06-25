import MaterialHeader from "../../Common/MaterialsHeader";
import { useOutletContext } from "react-router-dom";
import { getTextStatus, getCurrentStatus, getStringStatusByCurrentStatus } from "@/utils";
import { Input as AntInput } from "antd";
import type { InputStatus } from "@/types/editPropsType";
import { useAppDispatch } from "@/redux/hooks";
import { setContent } from "@/redux/schemaSlice";

interface InputProps {
  status?: InputStatus;
  preview?: boolean;
}

export default function Input(props: InputProps) {
  const { preview } = props;
  const outletContext: InputStatus = useOutletContext();
  const inputStatus: InputStatus = props.status || outletContext;
  const dispatch = useAppDispatch();
  
  if (!inputStatus || !inputStatus.title) {
    return <div>加载中...</div>;
  }

  const computedState = {
    title: getTextStatus(inputStatus.title),
    desc: getTextStatus(inputStatus.desc),
    content: getTextStatus(inputStatus.content),
    position: getCurrentStatus(inputStatus.position),
    titleSize: getStringStatusByCurrentStatus(inputStatus.titleSize),
    descSize: getStringStatusByCurrentStatus(inputStatus.descSize),
    titleWeight: getCurrentStatus(inputStatus.titleWeight),
    descWeight: getCurrentStatus(inputStatus.descWeight),
    titleItalic: getCurrentStatus(inputStatus.titleItalic),
    descItalic: getCurrentStatus(inputStatus.descItalic),
    titleColor: getTextStatus(inputStatus.titleColor),
    descColor: getTextStatus(inputStatus.descColor),
  };

  const positionMap: Record<number, 'left' | 'center' | 'right'> = {
    0: 'left',
    1: 'center',
    2: 'right',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (preview) return;
    dispatch(setContent(e.target.value));
  };

  return (
    <div style={{ textAlign: positionMap[computedState.position] ?? 'left' }}>
      <MaterialHeader {...computedState} />
      <div style={{ paddingTop: "10px" }}>
        <AntInput placeholder={computedState.content} onChange={handleChange} style={{ width: "100%" }} />
      </div>
    </div>
  );
}
