import Context from '../../android/content/Context';
import TextView from '../../android/widget/TextView';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
export default class DigitalClock extends TextView {
    public static class: Class<DigitalClock>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    protected onDetachedFromWindow(): void;
    protected onAttachedToWindow(): void;
    public getAccessibilityClassName(): CharSequence;
}
