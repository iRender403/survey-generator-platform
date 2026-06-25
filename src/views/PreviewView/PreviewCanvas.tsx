// views/PreviewView/PreviewCanvas.tsx
import { useAppSelector } from "@/redux/hooks";
import { materialComponentMap } from "@/config/dufaultStatues/componentMap";
import { Card, Empty } from "antd";

import type { ComponentStatus } from "@/types/schemaDiscript";

export default function PreviewCanvas() {
  // 从 editor store 获取画布上的组件列表（与 CenterView 相同的数据源）
  const comStatus: ComponentStatus[] = useAppSelector(
    (state) => state.editor.comStatus
  );

  // 暂无题目时的空状态
  if (comStatus.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        <Empty description="暂无题目，请返回编辑器添加" />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {comStatus.map((component, index) => {
        // 根据 type 获取对应的渲染组件
        const MaterialComponent = materialComponentMap[component.type];

        if (!MaterialComponent) {
          console.warn(`未知的组件类型: ${component.type}`);
          return null;
        }

        return (
          <Card
            key={component.id}
            title={`Q${index + 1}`}
            style={{ marginBottom: "20px" }}
          >
            <MaterialComponent status={component.status as any} preview={true} />
          </Card>
        );
      })}
    </div>
  );
}
