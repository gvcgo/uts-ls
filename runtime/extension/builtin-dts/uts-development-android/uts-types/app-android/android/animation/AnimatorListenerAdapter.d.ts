import AnimatorListener from '../../android/animation/Animator/AnimatorListener';
import AnimatorPauseListener from '../../android/animation/Animator/AnimatorPauseListener';
import Class from '../../java/lang/Class';
import Animator from '../../android/animation/Animator';
export default class AnimatorListenerAdapter implements AnimatorListener, AnimatorPauseListener {
    public static class: Class<AnimatorListenerAdapter>;
    public constructor();
    public onAnimationStart(param0: Animator): void;
    public onAnimationPause(param0: Animator): void;
    public onAnimationCancel(param0: Animator): void;
    public onAnimationResume(param0: Animator): void;
    public onAnimationRepeat(param0: Animator): void;
    public onAnimationEnd(param0: Animator): void;
}
