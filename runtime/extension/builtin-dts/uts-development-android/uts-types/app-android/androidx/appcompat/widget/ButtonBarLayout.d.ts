import Context from '../../../android/content/Context';
import LinearLayout from '../../../android/widget/LinearLayout';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
export default class ButtonBarLayout extends LinearLayout {
    public static class: Class<ButtonBarLayout>;
    public constructor(param0: Context, param1: AttributeSet);
    public getMinimumHeight(): number;
    public setAllowStacking(param0: boolean): void;
    protected onMeasure(param0: number, param1: number): void;
}
