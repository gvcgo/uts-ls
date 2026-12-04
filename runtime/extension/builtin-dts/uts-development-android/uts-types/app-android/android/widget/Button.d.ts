import Context from '../../android/content/Context';
import TextView from '../../android/widget/TextView';
import PointerIcon from '../../android/view/PointerIcon';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import MotionEvent from '../../android/view/MotionEvent';
import Class from '../../java/lang/Class';
export default class Button extends TextView {
    public static class: Class<Button>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public onResolvePointerIcon(param0: MotionEvent, param1: number): PointerIcon;
    public getAccessibilityClassName(): CharSequence;
}
