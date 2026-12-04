import MarginLayoutParams from '../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../android/content/Context';
import LayoutParams from '../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import LayoutParams from '../../../android/widget/LinearLayout/LayoutParams';
import TypedArray from '../../../android/content/res/TypedArray';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public span: number;
    public column: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: number);
    public constructor();
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    protected setBaseAttributes(param0: TypedArray, param1: number, param2: number): void;
}
