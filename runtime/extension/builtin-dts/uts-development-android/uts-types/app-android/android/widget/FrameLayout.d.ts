import LayoutParams from '../../android/widget/FrameLayout/LayoutParams';
import Context from '../../android/content/Context';
import LayoutParams from '../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
import ViewGroup from '../../android/view/ViewGroup';
export default class FrameLayout extends ViewGroup {
    public static class: Class<FrameLayout>;
    static LayoutParams: typeof LayoutParams;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    protected generateDefaultLayoutParams(): LayoutParams;
    public shouldDelayChildPressedState(): boolean;
    protected generateLayoutParams(param0: LayoutParams): LayoutParams;
    protected onMeasure(param0: number, param1: number): void;
    public setForegroundGravity(param0: number): void;
    public generateLayoutParams(param0: AttributeSet): LayoutParams;
    protected checkLayoutParams(param0: LayoutParams): boolean;
    public generateLayoutParams(param0: AttributeSet): LayoutParams;
    public getConsiderGoneChildrenWhenMeasuring(): boolean;
    public getMeasureAllChildren(): boolean;
    protected generateDefaultLayoutParams(): LayoutParams;
    public getAccessibilityClassName(): CharSequence;
    public setMeasureAllChildren(param0: boolean): void;
}
