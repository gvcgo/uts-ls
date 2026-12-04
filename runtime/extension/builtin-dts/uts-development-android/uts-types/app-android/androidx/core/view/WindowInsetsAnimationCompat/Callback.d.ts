import List from '../../../../java/util/List';
import WindowInsets from '../../../../android/view/WindowInsets';
import DispatchMode from '../../../../androidx/core/view/WindowInsetsAnimationCompat/Callback/DispatchMode';
import WindowInsetsAnimationCompat from '../../../../androidx/core/view/WindowInsetsAnimationCompat';
import Class from '../../../../java/lang/Class';
import WindowInsetsCompat from '../../../../androidx/core/view/WindowInsetsCompat';
import BoundsCompat from '../../../../androidx/core/view/WindowInsetsAnimationCompat/BoundsCompat';
export default class Callback {
    public static class: Class<Callback>;
    public mDispachedInsets: WindowInsets;
    public static DISPATCH_MODE_STOP: number;
    public static DISPATCH_MODE_CONTINUE_ON_SUBTREE: number;
    static DispatchMode: typeof DispatchMode;
    public constructor(param0: number);
    public onProgress(param0: WindowInsetsCompat, param1: List<any>): WindowInsetsCompat;
    public onPrepare(param0: WindowInsetsAnimationCompat): void;
    public onEnd(param0: WindowInsetsAnimationCompat): void;
    public onStart(param0: WindowInsetsAnimationCompat, param1: BoundsCompat): BoundsCompat;
    public getDispatchMode(): number;
}
