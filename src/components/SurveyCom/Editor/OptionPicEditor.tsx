import { useContext } from 'react';
import { Input, Button, Upload, Image, message } from 'antd';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { UpdateStatusContext } from '@/views/MaterialView/Layout';

interface PicOption {
  picTitle: string;
  picDesc: string;
  value: string;
}

interface OptionPicEditorProps {
  type: string;
  status: {
    status: PicOption[];
  };
  onUpdate?: (type: string, value: PicOption[]) => void;
}

export default function OptionPicEditor(props: OptionPicEditorProps) {
  const { type, status, onUpdate } = props;
  const options = status.status;
  const updateStatus = useContext(UpdateStatusContext);

  const handleUpdateOptions = (newOptions: PicOption[]) => {
    if (onUpdate) {
      onUpdate(type, newOptions);
    } else if (updateStatus) {
      updateStatus(type, newOptions);
    }
  };

  const handleImageChange = (index: number, url: string) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], value: url };
    handleUpdateOptions(newOptions);
  };

  const handleTitleChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], picTitle: value };
    handleUpdateOptions(newOptions);
  };

  const handleDescChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], picDesc: value };
    handleUpdateOptions(newOptions);
  };

  const handleAddOption = () => {
    const newOptions = [
      ...options,
      {
        picTitle: `图片标题${options.length + 1}`,
        picDesc: '',
        value: '',
      },
    ];
    handleUpdateOptions(newOptions);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length <= 2) {
      message.warning('至少保留2个图片选项');
      return;
    }
    const newOptions = options.filter((_, i) => i !== index);
    handleUpdateOptions(newOptions);
  };

  const createCustomRequest = (index: number) => async (uploadOpts: any) => {
    const { file, onSuccess, onError } = uploadOpts;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('http://localhost:3001/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.url) {
        message.success('上传成功');
        handleImageChange(index, data.url);
        onSuccess(data);
      } else {
        message.error('上传失败：未返回图片地址');
        onError(new Error('No url in response'));
      }
    } catch (err) {
      message.error('上传失败');
      onError(err);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: 16, fontWeight: 'bold', marginRight: 8 }}>题目选项</span>
        <Button type="primary" shape="circle" icon={<PlusOutlined />} size="small" onClick={handleAddOption} />
      </div>

      {options.map((option, index) => (
        <div key={index} style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: '#333' }}>选项{index + 1}</span>
            <MinusCircleOutlined
              style={{ color: '#ff4d4f', fontSize: 18, marginLeft: 8, cursor: 'pointer' }}
              onClick={() => handleRemoveOption(index)}
            />
          </div>

          {option.value ? (
            <div style={{ marginBottom: 8 }}>
              <Image src={option.value} width={120} style={{ marginRight: 8 }} />
              <Upload
                showUploadList={false}
                customRequest={createCustomRequest(index)}
              >
                <Button size="small">重新上传</Button>
              </Upload>
            </div>
          ) : (
            <Upload
              showUploadList={false}
              customRequest={createCustomRequest(index)}
            >
              <Button icon={<PlusOutlined />}>上传图片</Button>
            </Upload>
          )}

          <Input
            placeholder="图片标题"
            value={option.picTitle}
            onChange={(e) => handleTitleChange(index, e.target.value)}
            style={{ marginBottom: 8 }}
          />

          <Input.TextArea
            placeholder="说明（选填，限30字）"
            value={option.picDesc}
            onChange={(e) => handleDescChange(index, e.target.value)}
            maxLength={30}
            showCount
            rows={2}
          />
        </div>
      ))}
    </div>
  );
}
