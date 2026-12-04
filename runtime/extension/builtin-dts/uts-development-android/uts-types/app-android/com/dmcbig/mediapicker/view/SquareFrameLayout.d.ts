import Context from '../../../../android/content/Context';
import AttributeSet from '../../../../android/util/AttributeSet';
import FrameLayout from '../../../../android/widget/FrameLayout';
import Class from '../../../../java/lang/Class';
export default class SquareFrameLayout extends FrameLayout {
    public static class: Class<SquareFrameLayout>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    protected onMeasure(param0: number, param1: number): void;
}
