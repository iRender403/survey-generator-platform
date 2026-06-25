import { DashboardOutlined } from "@ant-design/icons";
import type { EditItemConfig } from "@/types/editorStatusType";

export default function SurveyEditorConfig(): EditItemConfig[] {
  return [
    {
      title: "单选选项",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "single-select", ComName: "单选题" },
        { materialName: "single-pic-select", ComName: "图片单选题" },
        { materialName: "multi-select", ComName: "多选题" },
      ],
    },
    {
      title: "输入框",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "input", ComName: "输入框" },
        { materialName: "textarea", ComName: "多行文本" },
      ],
    },
    {
      title: "高级题型",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "rating", ComName: "评分题" },
        { materialName: "date-picker", ComName: "日期选择" },
        { materialName: "nps", ComName: "NPS净推荐值" },
      ],
    },
    {
      title: "个人信息",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "name-input", ComName: "姓名" },
        { materialName: "phone-input", ComName: "手机号" },
        { materialName: "email-input", ComName: "邮箱" },
      ],
    },
    {
      title: "联系方式",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "tel-input", ComName: "固定电话" },
        { materialName: "address", ComName: "地址" },
      ],
    },
    {
      title: "备注说明",
      icon: <DashboardOutlined />,
      list: [
        { materialName: "note", ComName: "备注说明" },
      ],
    },
  ];
}
