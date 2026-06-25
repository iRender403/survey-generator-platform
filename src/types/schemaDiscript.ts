import type { SingleSelectStatus } from "@/config/dufaultStatues/SingleSelect";
import type { SinglePicSelectStatus } from "@/config/dufaultStatues/SinglePicSelect";
import type { MultiSelectStatus } from "@/config/dufaultStatues/MultiSelect";
import type { InputComponentStatus } from "@/config/dufaultStatues/Input";
import type { RatingStatus } from "@/config/dufaultStatues/Rating";
import type { DatePickerStatus } from "@/config/dufaultStatues/DatePicker";
import type { NPSStatus } from "@/config/dufaultStatues/NPS";
import type { NoteStatus } from "@/config/dufaultStatues/Note";
import type { NameInputComponentStatus } from "@/config/dufaultStatues/NameInput";
import type { PhoneInputComponentStatus } from "@/config/dufaultStatues/PhoneInput";
import type { EmailInputComponentStatus } from "@/config/dufaultStatues/EmailInput";
import type { TelInputComponentStatus } from "@/config/dufaultStatues/TelInput";
import type { AddressComponentStatus } from "@/config/dufaultStatues/Address";
import type { TextareaComponentStatus } from "@/config/dufaultStatues/Textarea";

// 组件状态的联合类型
export type ComponentStatus
    = SingleSelectStatus
    | SinglePicSelectStatus
    | MultiSelectStatus
    | InputComponentStatus
    | RatingStatus
    | DatePickerStatus
    | NPSStatus
    | NoteStatus
    | NameInputComponentStatus
    | PhoneInputComponentStatus
    | EmailInputComponentStatus
    | TelInputComponentStatus
    | AddressComponentStatus
    | TextareaComponentStatus;