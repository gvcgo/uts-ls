import List from '../../../java/util/List';
import WindowInsets from '../../../android/view/WindowInsets';
import Class from '../../../java/lang/Class';
import WindowInsetsAnimation from '../../../android/view/WindowInsetsAnimation';
import Bounds from '../../../android/view/WindowInsetsAnimation/Bounds';
export default class Callback {
    public static class: Class<Callback>;
    public static DISPATCH_MODE_STOP: number;
    public static DISPATCH_MODE_CONTINUE_ON_SUBTREE: number;
    public constructor(param0: number);
    public onProgress(param0: WindowInsets, param1: List<any>): WindowInsets;
    public onStart(param0: WindowInsetsAnimation, param1: Bounds): Bounds;
    public onEnd(param0: WindowInsetsAnimation): void;
    public onPrepare(param0: WindowInsetsAnimation): void;
    public getDispatchMode(): number;
}
