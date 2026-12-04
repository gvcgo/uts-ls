import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import Transformation from '../../../android/view/animation/Transformation';
import Class from '../../../java/lang/Class';
import Animation from '../../../android/view/animation/Animation';
export default class ScaleAnimation extends Animation {
    public static class: Class<ScaleAnimation>;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number);
    protected applyTransformation(param0: number, param1: Transformation): void;
    public initialize(param0: number, param1: number, param2: number, param3: number): void;
}
