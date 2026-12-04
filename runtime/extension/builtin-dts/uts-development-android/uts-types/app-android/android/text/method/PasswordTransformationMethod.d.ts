import Rect from '../../../android/graphics/Rect';
import CharSequence from '../../../java/lang/CharSequence';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Editable from '../../../android/text/Editable';
import TransformationMethod from '../../../android/text/method/TransformationMethod';
import TextWatcher from '../../../android/text/TextWatcher';
export default class PasswordTransformationMethod implements TransformationMethod, TextWatcher {
    public static class: Class<PasswordTransformationMethod>;
    public constructor();
    public afterTextChanged(param0: Editable): void;
    public getTransformation(param0: CharSequence, param1: View): CharSequence;
    public beforeTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
    public onFocusChanged(param0: View, param1: CharSequence, param2: boolean, param3: number, param4: Rect): void;
    public onTextChanged(param0: CharSequence, param1: number, param2: number, param3: number): void;
    public static getInstance(): PasswordTransformationMethod;
}
