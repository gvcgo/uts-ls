import Context from '../../android/content/Context';
import StateListAnimator from '../../android/animation/StateListAnimator';
import Class from '../../java/lang/Class';
import Animator from '../../android/animation/Animator';
export default class AnimatorInflater {
    public static class: Class<AnimatorInflater>;
    public constructor();
    public static loadStateListAnimator(param0: Context, param1: number): StateListAnimator;
    public static loadAnimator(param0: Context, param1: number): Animator;
}
