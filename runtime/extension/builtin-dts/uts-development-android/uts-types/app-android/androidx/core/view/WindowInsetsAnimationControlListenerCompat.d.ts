import Class from '../../../java/lang/Class';
import WindowInsetsAnimationControllerCompat from '../../../androidx/core/view/WindowInsetsAnimationControllerCompat';
export default interface WindowInsetsAnimationControlListenerCompat {
    onFinished(param0: WindowInsetsAnimationControllerCompat): void;
    onCancelled(param0: WindowInsetsAnimationControllerCompat): void;
    onReady(param0: WindowInsetsAnimationControllerCompat, param1: number): void;
}
