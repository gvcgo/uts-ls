import CharSequence from '../../java/lang/CharSequence';
import NoCopySpan from '../../android/text/NoCopySpan';
import Class from '../../java/lang/Class';
import Editable from '../../android/text/Editable';
export default interface TextWatcher extends NoCopySpan {
    afterTextChanged(param0: Editable): void;
    beforeTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
    onTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
}
