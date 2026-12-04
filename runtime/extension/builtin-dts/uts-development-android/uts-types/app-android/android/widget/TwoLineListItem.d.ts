import Context from '../../android/content/Context';
import TextView from '../../android/widget/TextView';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import RelativeLayout from '../../android/widget/RelativeLayout';
import Class from '../../java/lang/Class';
export default class TwoLineListItem extends RelativeLayout {
    public static class: Class<TwoLineListItem>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public getText2(): TextView;
    public getText1(): TextView;
    protected onFinishInflate(): void;
    public getAccessibilityClassName(): CharSequence;
}
