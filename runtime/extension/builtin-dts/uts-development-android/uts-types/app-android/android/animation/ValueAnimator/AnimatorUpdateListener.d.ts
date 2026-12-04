import Class from '../../../java/lang/Class';
import ValueAnimator from '../../../android/animation/ValueAnimator';
export default interface AnimatorUpdateListener {
    onAnimationUpdate(param0: ValueAnimator): void;
}
