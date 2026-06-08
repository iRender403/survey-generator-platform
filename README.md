# Survey Generator

> 低代码问卷生成器 — 拖拽搭建 + 可视化配置 + 一键预览

[![React](https://img.shields.io/badge/React-19-087ea4?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)](https://vite.dev)
[![Redux](https://img.shields.io/badge/Redux_Toolkit-2.11-764abc?logo=redux)](https://redux-toolkit.js.org)
[![Ant Design](https://img.shields.io/badge/Ant_Design-6-1677ff?logo=antdesign)](https://ant.design)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

<!-- TODO: GIF 占位 — 展示从创建问卷到预览的完整流程，完成后替换 -->

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动前端开发服务器 (http://localhost:5173)
pnpm dev

# 启动图片上传后端 (端口 3001)
node server/server.js
```

## 项目结构

```
src/
├── components/
│   ├── SurveyCom/
│   │   ├── Materials/       ← 6 种物料组件（用户看到的问卷题目）
│   │   │   ├── SelectComs/   — SingleSelect, MultiSelect, OptionSelect,
│   │   │   │                   SinglePicSelect, MultiPicSelect
│   │   │   └── InputComs/    — Input
│   │   └── Editor/           ← 9 种编辑器（属性配置面板）
│   │       ├── TitleEditor, DescEditor, ContentEditor
│   │       ├── OptionEditor, OptionPicEditor
│   │       ├── PositionEditor, SizeEditor
│   │       └── WeightEditor, ItalicEditor, ColorEditor
│   ├── Editor/               ← 编辑器布局组件
│   └── Common/               ← 通用组件 (Header)
│
├── redux/                    ← Redux Toolkit 双 Slice 设计
│   ├── schemaSlice.ts         — 组件市场状态（按类型隔离）
│   └── editorSlice.ts         — 画布编辑器状态（按列表隔离）
│
├── views/
│   ├── EditorView/           ← 三栏编辑器（组件库 | 画布 | 属性）
│   │   ├── EditorLeftView/   — 题型面板 + 大纲树
│   │   ├── CenterView.tsx     — 画布（拖拽排序）
│   │   └── RightView.tsx      — 属性编辑面板
│   └── MaterialView/         ← 组件市场（预览各题型）
│
├── config/                   ← 组件注册（componentMap + defaultStatus）
├── types/                    ← BaseStatus → OptionsStatus / InputStatus
├── hooks/                    ← @dnd-kit 拖拽 Hook 封装
├── routers/                  ← react-router-dom 7 路由配置
└── utils/                    ← 工具函数
```

## 核心数据流

```
Marketplace (组件市场):
  URL 路由 → loader → schemaSlice → Material 组件渲染
  编辑器修改 → UpdateStatusContext → dispatch → schemaSlice 更新

Editor (画布编辑器):
  添加组件 → editorSlice.comStatus → CenterView 动态渲染
  选中组件 → currentIndex → RightView 属性面板
  拖拽排序 → reorderComponents → comStatus 数组重排
```

两个 Slice 不直接通信 — 组件市场和画布编辑器是独立的视图和独立的数据。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 · TypeScript 6 |
| 构建 | Vite 8 |
| 状态管理 | Redux Toolkit 2.11 |
| UI 组件库 | Ant Design 6 · @ant-design/icons |
| 拖拽 | @dnd-kit (core + sortable) |
| 路由 | react-router-dom 7 |
| 样式 | SCSS + Tailwind CSS 4 |
| 后端 | Express + multer（图片上传） |
| 包管理 | pnpm |

## 架构决策

详见 [ARCHITECTURE-DECISIONS.md](./ARCHITECTURE-DECISIONS.md) — 5 篇 ADR，每篇包含适用场景、边界条件、替代方案对比和迁移触发条件：

- 配置化组件系统和自动注册演进路径
- Redux Toolkit 双 Slice 设计及其替代方案
- BaseStatus 继承式配置结构的取舍
- @dnd-kit 选型分析
- SCSS + Tailwind 混用策略

## 开发路线

详见 [TODO/DEVELOPMENT-ROADMAP.md](./TODO/DEVELOPMENT-ROADMAP.md)

| Phase | 目标 | 状态 |
|-------|------|------|
| Phase 1 | 功能闭环 — 预览模式、大纲树、问卷级配置、拖入画布 | 🚧 进行中 |
| Phase 2 | AI 集成 — 自然语言生成问卷 | 📋 计划中 |
| Phase 3 | 深度重构 — 类型系统、注册中心、测试覆盖 | 📋 计划中 |
