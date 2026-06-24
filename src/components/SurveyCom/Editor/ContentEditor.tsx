import { Input } from 'antd';
import { useContext } from 'react';
import { UpdateStatusContext } from '@/views/MaterialView/Layout';

interface ContentEditorProps {
  type: string;
  status: any;
  onUpdate?: (type: string, value: string) => void;
}

export default function ContentEditor(props: ContentEditorProps) {
  const { type, onUpdate, status } = props;
  const updateStatus = useContext(UpdateStatusContext);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (onUpdate) {
      onUpdate(type, value);
    } else if (updateStatus) {
      updateStatus(type, value);
    }
  };

  return (
    <div>
      <label style={{ display: 'block', marginBottom: '8px' }}>占位文本内容</label>
      <Input placeholder="请输入占位文本" onChange={handleChange} />
    </div>
  );
}
