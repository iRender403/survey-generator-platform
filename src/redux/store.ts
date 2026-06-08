import { configureStore } from '@reduxjs/toolkit';
import schemaReducer from './schemaSlice';
import editorReducer from './editorSlice';

export const store = configureStore({
  reducer: {
    selectStatus: schemaReducer,
    editor: editorReducer,
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem('survey-editor', JSON.stringify(store.getState().editor));
  } catch {
    // localStorage full or unavailable, silently ignore
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
