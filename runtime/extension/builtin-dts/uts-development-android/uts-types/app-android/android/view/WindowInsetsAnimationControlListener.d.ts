import Class from '../../java/lang/Class';
import WindowInsetsAnimationController from '../../android/view/WindowInsetsAnimationController';
export default interface WindowInsetsAnimationControlListener {
    onCancelled(param0: WindowInsetsAnimationController): void;
    onReady(param0: WindowInsetsAnimationController, param1: number): void;
    onFinished(param0: WindowInsetsAnimationController): void;
}
