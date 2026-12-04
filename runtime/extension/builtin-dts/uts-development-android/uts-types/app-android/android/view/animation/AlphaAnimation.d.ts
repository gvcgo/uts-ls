import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import Transformation from '../../../android/view/animation/Transformation';
import Class from '../../../java/lang/Class';
import Animation from '../../../android/view/animation/Animation';
export default class AlphaAnimation extends Animation {
    public static class: Class<AlphaAnimation>;
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected applyTransformation(param0: number, param1: Transformation): void;
    public willChangeTransformationMatrix(): boolean;
    public willChangeBounds(): boolean;
}
