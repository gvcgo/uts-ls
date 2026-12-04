import Class from '../../../../java/lang/Class';
import Animation from '../../../../android/view/animation/Animation';
export default interface AnimationListener {
    onAnimationStart(param0: Animation): void;
    onAnimationEnd(param0: Animation): void;
    onAnimationRepeat(param0: Animation): void;
}
