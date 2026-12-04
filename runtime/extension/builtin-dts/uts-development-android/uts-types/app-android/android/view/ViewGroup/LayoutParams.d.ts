import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import AnimationParameters from '../../../android/view/animation/LayoutAnimationController/AnimationParameters';
import Class from '../../../java/lang/Class';
import TypedArray from '../../../android/content/res/TypedArray';
export default class LayoutParams {
    public static class: Class<LayoutParams>;
    public height: number;
    public width: number;
    public layoutAnimationParameters: AnimationParameters;
    public static FILL_PARENT: number;
    public static MATCH_PARENT: number;
    public static WRAP_CONTENT: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public resolveLayoutDirection(param0: number): void;
    protected setBaseAttributes(param0: TypedArray, param1: number, param2: number): void;
}
