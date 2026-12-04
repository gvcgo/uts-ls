import Class from '../../../java/lang/Class';
import Animator from '../../../android/animation/Animator';
export default interface AnimatorListener {
    onAnimationStart(param0: Animator, param1: boolean): void;
    onAnimationStart(param0: Animator): void;
    onAnimationCancel(param0: Animator): void;
    onAnimationEnd(param0: Animator, param1: boolean): void;
    onAnimationRepeat(param0: Animator): void;
    onAnimationEnd(param0: Animator): void;
}
