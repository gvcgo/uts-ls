import Class from '../../../java/lang/Class';
import Animator from '../../../android/animation/Animator';
export default interface AnimatorPauseListener {
    onAnimationPause(param0: Animator): void;
    onAnimationResume(param0: Animator): void;
}
