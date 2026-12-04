import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
import Editable from '../../android/text/Editable';
import TextWatcher from '../../android/text/TextWatcher';
export default class PhoneNumberFormattingTextWatcher implements TextWatcher {
    public static class: Class<PhoneNumberFormattingTextWatcher>;
    public constructor();
    public constructor(param0: string);
    public afterTextChanged(param0: Editable): void;
    public beforeTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
    public onTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
}
