import { createSlice } from '@reduxjs/toolkit';
import { defaultStatusMap } from '@/config/dufaultStatues/defaultStatusMap';

const initialState = {
  currentSelectStatus: 'single-select',
  com: {
    'single-select': defaultStatusMap['single-select'](),
    'single-pic-select': defaultStatusMap['single-pic-select'](),
    'multi-select': defaultStatusMap['multi-select'](),
    'input': defaultStatusMap['input'](),
    'rating': defaultStatusMap['rating'](),
    'date-picker': defaultStatusMap['date-picker'](),
    'nps': defaultStatusMap['nps'](),
    'note': defaultStatusMap['note'](),
    'name-input': defaultStatusMap['name-input'](),
    'phone-input': defaultStatusMap['phone-input'](),
    'email-input': defaultStatusMap['email-input'](),
    'tel-input': defaultStatusMap['tel-input'](),
    'address': defaultStatusMap['address'](),
    'textarea': defaultStatusMap['textarea'](),
  },
};

const schemaSlice = createSlice({
  name: 'schema',
  initialState,
  reducers: {
    // 设置当前选中的组件状态
    setSelectStatus(state, { payload }) {
      state.currentSelectStatus = payload;
    },
    // 更新当前选中的组件的描述状态
    setTextStatue(state, { payload }) {
      const oldValue = state.com[state.currentSelectStatus].status.desc.status;
      state.com[state.currentSelectStatus].status.desc.status = payload;
    },
    // 更新图片选项状态
    // TODO: Phase 3 — 与 setOptions 逻辑完全相同，考虑合并
    setPicOptions(state, { payload }) {
      const oldValue = state.com[state.currentSelectStatus].status.options.status;
      state.com[state.currentSelectStatus].status.options.status = payload;
    },
    // 更新普通选项状态
    // TODO: Phase 3 — 与 setPicOptions 逻辑完全相同，考虑合并
    setOptions(state, { payload }) {
      const oldValue = state.com[state.currentSelectStatus].status.options.status;
      state.com[state.currentSelectStatus].status.options.status = payload;

    },
    // 更新标题状态
    setTitle(state, { payload }) {

      const oldValue = state.com[state.currentSelectStatus].status.title.status;
      state.com[state.currentSelectStatus].status.title.status = payload;

    },
    // 更新内容状态
    setContent(state, { payload }) {

      const oldValue = state.com[state.currentSelectStatus].status.content.status;
      state.com[state.currentSelectStatus].status.content.status = payload;

    },
  },
});
export type SchemaState = typeof initialState;
export const { setSelectStatus, setTextStatue, setPicOptions, setOptions, setTitle, setContent } = schemaSlice.actions;
export default schemaSlice.reducer;
