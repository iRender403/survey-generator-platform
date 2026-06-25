import EditorView from "@/views/EditorView";
import PreviewView from "@/views/PreviewView";
import MaterialView from "@/views/MaterialView";
import AdvancedGroupView from "@/views/MaterialView/AdvancedGroupView";
import InputGroupView from "@/views/MaterialView/InputGroupView";
import ContactGroupView from "@/views/MaterialView/ContactGroupView";
import SelectGropView from "@/views/MaterialView/SelectGropView";
import NoteGroupView from "@/views/MaterialView/NoteGroupView";
import PersonalInfoGroupView from "@/views/MaterialView/PersonalInfoGroupView";
import SinglePicSelect from "@/components/SurveyCom/Materials/SelectComs/SinglePicSelect";
import MultiPicSelect from "@/components/SurveyCom/Materials/SelectComs/MultiPicSelect";
import OptionSelect from "@/components/SurveyCom/Materials/SelectComs/OptionSelect";
import MultiSelect from "@/components/SurveyCom/Materials/SelectComs/MultiSelect";
import SingleSelect from "@/components/SurveyCom/Materials/SelectComs/SingleSelect";
import SurveyComType from "@/views/EditorView/EditorLeftView/SurveyComType";
import Outline from "@/views/EditorView/EditorLeftView/Outline";
import Input from "@/components/SurveyCom/Materials/InputComs/Input";
import Rating from "@/components/SurveyCom/Materials/AdvancedComs/Rating";
import DatePicker from "@/components/SurveyCom/Materials/AdvancedComs/DatePicker";
import NPS from "@/components/SurveyCom/Materials/AdvancedComs/NPS";
import Note from "@/components/SurveyCom/Materials/NoteComs/Note";
import NameInput from "@/components/SurveyCom/Materials/PersonalInfoComs/NameInput";
import PhoneInput from "@/components/SurveyCom/Materials/PersonalInfoComs/PhoneInput";
import EmailInput from "@/components/SurveyCom/Materials/PersonalInfoComs/EmailInput";
import TelInput from "@/components/SurveyCom/Materials/ContactComs/TelInput";
import Address from "@/components/SurveyCom/Materials/ContactComs/Address";
import Textarea from "@/components/SurveyCom/Materials/InputComs/Textarea";

import App from "@/App";
import { createBrowserRouter, type RouteObject, Navigate, type LoaderFunctionArgs } from "react-router-dom";
import { store } from "@/redux/store";
import { setSelectStatus } from "@/redux/schemaSlice";

const capturePathLoader = ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const targetPath = url.pathname;
  const selectStatus = targetPath.split("/").pop();
  // 同步派发到 Redux
  store.dispatch(setSelectStatus(selectStatus));
  return null; // 这个 loader 不需要给组件返回数据
};
const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
  },
  // 编辑器
  {
    path: "/editor",
    element: <EditorView />,
    children: [
      {
        path: "type",
        element: <SurveyComType />,
      },
      {
        path: "outline",
        element: <Outline />,
      },
      {
        index: true,
        element: <Navigate to="type" replace />,
      },
    ],
  },
  // 问卷预览
  {
    path: "/preview",
    element: <PreviewView />,
  },
  // 组件市场
  {
    path: "/material",
    element: <MaterialView />,

    children: [
      {
        index: true,
        element: <Navigate to="select" replace />,
      },
      // 高级选项
      {
        path: "advanced",
        element: <AdvancedGroupView />,
        children: [
          {
            index: true,
            element: <Navigate to="rating" replace />,
          },
          {
            path: "rating",
            loader: capturePathLoader,
            element: <Rating />,
          },
          {
            path: "date-picker",
            loader: capturePathLoader,
            element: <DatePicker />,
          },
          {
            path: "nps",
            loader: capturePathLoader,
            element: <NPS />,
          },
        ],
      },
      // 输入框
      {
        path: "input",
        element: <InputGroupView />,
        children: [
          {
            index: true,
            element: <Navigate to="input" replace />,
          },
          {
            path: "input",
            loader: capturePathLoader,
            element: <Input />,
          },
          {
            path: "textarea",
            loader: capturePathLoader,
            element: <Textarea />,
          },
        ],
      },
      // 联系人
      {
        path: "contact",
        element: <ContactGroupView />,
        children: [
          {
            index: true,
            element: <Navigate to="tel-input" replace />,
          },
          {
            path: "tel-input",
            loader: capturePathLoader,
            element: <TelInput />,
          },
          {
            path: "address",
            loader: capturePathLoader,
            element: <Address />,
          },
        ],
      },
      // 选择框
      {
        path: "select",
        element: <SelectGropView />,
        children: [
          {
            index: true,
            element: <Navigate to="single-select" replace />,
          },
          {
            path: "single-select",
            element: <SingleSelect />,
            loader: capturePathLoader,
          },
          {
            path: "multi-select",
            element: <MultiSelect />,
            loader: capturePathLoader,
          },
          {
            path: "option-select",
            element: <OptionSelect />,
            loader: capturePathLoader,
          },
          {
            path: "single-pic-select",
            element: <SinglePicSelect />,
            loader: capturePathLoader,
          },
          {
            path: "multi-pic-select",
            element: <MultiPicSelect />,
            loader: capturePathLoader,
          },
        ],
      },
      // 个人信息
      {
        path: "personalinfo",
        element: <PersonalInfoGroupView />,
        children: [
          {
            index: true,
            element: <Navigate to="name-input" replace />,
          },
          {
            path: "name-input",
            loader: capturePathLoader,
            element: <NameInput />,
          },
          {
            path: "phone-input",
            loader: capturePathLoader,
            element: <PhoneInput />,
          },
          {
            path: "email-input",
            loader: capturePathLoader,
            element: <EmailInput />,
          },
        ],
      },
      // 备注
      {
        path: "note",
        element: <NoteGroupView />,
        children: [
          {
            index: true,
            element: <Navigate to="note" replace />,
          },
          {
            path: "note",
            loader: capturePathLoader,
            element: <Note />,
          },
        ],
      },
    ],
  },
];

export default createBrowserRouter(routes);
