import Context from '../../../android/content/Context';
import Interpolator from '../../../android/view/animation/Interpolator';
import LayoutAnimationController from '../../../android/view/animation/LayoutAnimationController';
import Class from '../../../java/lang/Class';
import Animation from '../../../android/view/animation/Animation';
export default class AnimationUtils {
    public static class: Class<AnimationUtils>;
    public constructor();
    public static loadInterpolator(param0: Context, param1: number): Interpolator;
    public static currentAnimationTimeMillis(): number;
    public static makeInAnimation(param0: Context, param1: boolean): Animation;
    public static loadAnimation(param0: Context, param1: number): Animation;
    public static loadLayoutAnimation(param0: Context, param1: number): LayoutAnimationController;
    public static makeOutAnimation(param0: Context, param1: boolean): Animation;
    public static makeInChildBottomAnimation(param0: Context): Animation;
}
