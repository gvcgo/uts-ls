import Context from '../../android/content/Context';
import AccessibilityNodeInfo from '../../android/view/accessibility/AccessibilityNodeInfo';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import CompoundButton from '../../android/widget/CompoundButton';
import Class from '../../java/lang/Class';
export default class RadioButton extends CompoundButton {
    public static class: Class<RadioButton>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public toggle(): void;
    public getAccessibilityClassName(): CharSequence;
    public onInitializeAccessibilityNodeInfo(param0: AccessibilityNodeInfo): void;
}
