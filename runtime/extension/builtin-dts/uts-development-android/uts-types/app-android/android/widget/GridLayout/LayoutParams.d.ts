import MarginLayoutParams from '../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../android/content/Context';
import LayoutParams from '../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../android/util/AttributeSet';
import Spec from '../../../android/widget/GridLayout/Spec';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import TypedArray from '../../../android/content/res/TypedArray';
export default class LayoutParams extends MarginLayoutParams {
    public static class: Class<LayoutParams>;
    public rowSpec: Spec;
    public columnSpec: Spec;
    public constructor(param0: LayoutParams);
    public constructor(param0: Spec, param1: Spec);
    public constructor();
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public equals(param0: Object): boolean;
    protected setBaseAttributes(param0: TypedArray, param1: number, param2: number): void;
    public setGravity(param0: number): void;
    public hashCode(): number;
}
