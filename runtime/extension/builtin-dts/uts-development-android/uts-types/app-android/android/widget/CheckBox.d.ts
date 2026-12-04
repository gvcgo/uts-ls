import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import CompoundButton from '../../android/widget/CompoundButton';
import Class from '../../java/lang/Class';
export default class CheckBox extends CompoundButton {
    public static class: Class<CheckBox>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public getAccessibilityClassName(): CharSequence;
}
