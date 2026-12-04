import Context from '../../android/content/Context';
import LayoutParams from '../../android/view/ViewGroup/LayoutParams';
import LayoutParams from '../../android/widget/AbsoluteLayout/LayoutParams';
import AttributeSet from '../../android/util/AttributeSet';
import Class from '../../java/lang/Class';
import ViewGroup from '../../android/view/ViewGroup';
export default class AbsoluteLayout extends ViewGroup {
    public static class: Class<AbsoluteLayout>;
    static LayoutParams: typeof LayoutParams;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    protected onMeasure(param0: number, param1: number): void;
    public generateLayoutParams(param0: AttributeSet): LayoutParams;
    public shouldDelayChildPressedState(): boolean;
    protected checkLayoutParams(param0: LayoutParams): boolean;
    protected generateLayoutParams(param0: LayoutParams): LayoutParams;
    protected generateDefaultLayoutParams(): LayoutParams;
}
