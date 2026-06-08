import { useState, useMemo } from "react";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { setCurrentIndex, reorderComponents, removeComponent } from "@/redux/editorSlice";
import { DeleteOutlined } from "@ant-design/icons";
import DraggableCom from "@/hooks/DraggableCom";
import editorType from "@/config/SurveyEditorConfig";
import type { ComponentStatus } from "@/types/schemaDiscript";

import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";


function useTypeNameMap(): Record<string, string> {
  return useMemo(() => {
    const map: Record<string, string> = {};
    for (const group of editorType()) {
      for (const item of group.list) {
        map[item.materialName] = item.ComName;
      }
    }
    return map;
  }, []);
}

export default function Outline() {
  const dispatch = useAppDispatch();
  const comStatus: ComponentStatus[] = useAppSelector((state) => state.editor.comStatus);
  const currentIndex = useAppSelector((state) => state.editor.currentIndex);
  const typeNameMap = useTypeNameMap();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 拖动触发器
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  // 空状态
  if (comStatus.length === 0) {
    return (
      <div>
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #e8e8e8",
            fontWeight: 500,
            fontSize: 14,
          }}
        >
          大纲
        </div>
        <div
          style={{
            padding: "40px 16px",
            textAlign: "center",
            color: "#999",
            fontSize: 13,
          }}
        >
          暂无题目，请从题型面板添加
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          padding: "12px 16px",
          borderBottom: "1px solid #e8e8e8",
          fontWeight: 500,
          fontSize: 14,
        }}
      >
        大纲
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(event) => setActiveId(event.active.id as string)}
        onDragEnd={(event) => {
          // 拖动结束后触发 1. 
          const oldIndex = comStatus.findIndex((item) => item.id === activeId);
          const newIndex = comStatus.findIndex((item) => item.id === event.over?.id);
          setActiveId(null);
          // oldIndex !== -1 防止意外拖动
          // newIndex !== -1 防止拖动到外部后依然处理
          // oldIndex !== newIndex 防止用户拖动后还是在原来的位置,导致的性能浪费
          if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
            dispatch(reorderComponents({ oldIndex, newIndex }));
          }
        }}
      >
        <SortableContext items={comStatus.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          <div style={{ padding: "8px 0" }}>
            {comStatus.map((component, index) => {
              const isCurrent = index === currentIndex;
              const isHovered = index === hoveredIndex;

              return (
                <DraggableCom key={component.id} id={component.id}>
                  <div
                    onClick={() => dispatch(setCurrentIndex(index))}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 16px",
                      margin: "2px 8px",
                      borderRadius: 4,
                      cursor: "pointer",
                      backgroundColor: isCurrent ? "#e6f4ff" : isHovered ? "#f5f5f5" : "transparent",
                      borderLeft: isCurrent ? "3px solid #1890ff" : "3px solid transparent",
                      transition: "background-color 0.2s, border-color 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        color: isCurrent ? "#1890ff" : "#333",
                        fontWeight: 500,
                      }}
                    >
                      {index + 1}. {typeNameMap[component.type] || component.type}
                    </span>
                    {isHovered && (
                      <DeleteOutlined
                        onClick={(e) => {
                          // 防止触发父元素的事件
                          e.stopPropagation();
                          dispatch(removeComponent({ id: component.id }));
                          setHoveredIndex(null);
                        }}
                        style={{
                          fontSize: 14,
                          color: "#ff4d4f",
                          cursor: "pointer",
                          padding: 4,
                        }}
                      />
                    )}
                  </div>
                </DraggableCom>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
