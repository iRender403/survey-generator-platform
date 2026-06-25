// 该文件用于定义默认状态的映射表
import singleSelectDefaultSelect from './SingleSelect';
import singlePicSelectDefaultSelect from './SinglePicSelect';
import multiSelectDefaultSelect from './MultiSelect';
import inputDefaultStatus from './Input';
import ratingDefaultStatus from './Rating';
import datePickerDefaultStatus from './DatePicker';
import npsDefaultStatus from './NPS';
import noteDefaultStatus from './Note';
import nameInputDefaultStatus from './NameInput';
import phoneInputDefaultStatus from './PhoneInput';
import emailInputDefaultStatus from './EmailInput';
import telInputDefaultStatus from './TelInput';
import addressDefaultStatus from './Address';
import textareaDefaultStatus from './Textarea';

export const defaultStatusMap = {
  'single-select': singleSelectDefaultSelect,
  'single-pic-select': singlePicSelectDefaultSelect,
  'multi-select': multiSelectDefaultSelect,
  'input': inputDefaultStatus,
  'rating': ratingDefaultStatus,
  'date-picker': datePickerDefaultStatus,
  'nps': npsDefaultStatus,
  'note': noteDefaultStatus,
  'name-input': nameInputDefaultStatus,
  'phone-input': phoneInputDefaultStatus,
  'email-input': emailInputDefaultStatus,
  'tel-input': telInputDefaultStatus,
  'address': addressDefaultStatus,
  'textarea': textareaDefaultStatus,
};
