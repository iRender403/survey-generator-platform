import SigleSelect from '@/components/SurveyCom/Materials/SelectComs/SingleSelect';
import MultiSelect from '@/components/SurveyCom/Materials/SelectComs/MultiSelect';
import OptionSelect from '@/components/SurveyCom/Materials/SelectComs/OptionSelect';
import SinglePicSelect from '@/components/SurveyCom/Materials/SelectComs/SinglePicSelect';
import MultiPicSelect from '@/components/SurveyCom/Materials/SelectComs/MultiPicSelect';
import Input from '@/components/SurveyCom/Materials/InputComs/Input';
import Rating from '@/components/SurveyCom/Materials/AdvancedComs/Rating';
import DatePicker from '@/components/SurveyCom/Materials/AdvancedComs/DatePicker';
import NPS from '@/components/SurveyCom/Materials/AdvancedComs/NPS';
import Note from '@/components/SurveyCom/Materials/NoteComs/Note';
import NameInput from '@/components/SurveyCom/Materials/PersonalInfoComs/NameInput';
import PhoneInput from '@/components/SurveyCom/Materials/PersonalInfoComs/PhoneInput';
import EmailInput from '@/components/SurveyCom/Materials/PersonalInfoComs/EmailInput';
import TelInput from '@/components/SurveyCom/Materials/ContactComs/TelInput';
import Address from '@/components/SurveyCom/Materials/ContactComs/Address';
import Textarea from '@/components/SurveyCom/Materials/InputComs/Textarea';
import TitleEditor from '@/components/SurveyCom/Editor/TitleEditor';
import DescEditor from '@/components/SurveyCom/Editor/DescEditor';
import OptionEditor from '@/components/SurveyCom/Editor/OptionEditor';
import PositionEditor from '@/components/SurveyCom/Editor/PositionEditor';
import SizeEditor from '@/components/SurveyCom/Editor/SizeEditor';
import WeightEditor from '@/components/SurveyCom/Editor/WeightEditor';
import ItalicEditor from '@/components/SurveyCom/Editor/ItalicEditor';
import ColorEditor from '@/components/SurveyCom/Editor/ColorEditor';
import OptionPicEditor from '@/components/SurveyCom/Editor/OptionPicEditor';
import ContentEditor from '@/components/SurveyCom/Editor/ContentEditor';

export const materialComponentMap = {
  'single-select': SigleSelect,
  'multi-select': MultiSelect,
  'option-select': OptionSelect,
  'single-pic-select': SinglePicSelect,
  'multi-pic-select': MultiPicSelect,
  'input': Input,
  'rating': Rating,
  'date-picker': DatePicker,
  'nps': NPS,
  'note': Note,
  'name-input': NameInput,
  'phone-input': PhoneInput,
  'email-input': EmailInput,
  'tel-input': TelInput,
  'address': Address,
  'textarea': Textarea,
} as const;

export const editorComponentMap = {
  'title-editor': TitleEditor,
  'desc-editor': DescEditor,
  'options-editor': OptionEditor,
  'position-editor': PositionEditor,
  'size-editor': SizeEditor,
  'weight-editor': WeightEditor,
  'italic-editor': ItalicEditor,
  'color-editor': ColorEditor,
  'options-pic-editor': OptionPicEditor,
  'content-editor': ContentEditor,
} as const;

export type MaterialType = keyof typeof materialComponentMap;
export type EditorType = keyof typeof editorComponentMap;
