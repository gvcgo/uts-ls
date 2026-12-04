import Impl from '../../../androidx/core/view/WindowInsetsAnimationControllerCompat/Impl';
import Class from '../../../java/lang/Class';
import WindowInsetsAnimationController from '../../../android/view/WindowInsetsAnimationController';
import Insets from '../../../androidx/core/graphics/Insets';
export default class WindowInsetsAnimationControllerCompat {
    public static class: Class<WindowInsetsAnimationControllerCompat>;
    public constructor();
    public constructor(param0: WindowInsetsAnimationController);
    public getTypes(): number;
    public isCancelled(): boolean;
    public isReady(): boolean;
    public finish(param0: boolean): void;
    public getCurrentFraction(): number;
    public getShownStateInsets(): Insets;
    public getCurrentAlpha(): number;
    public setInsetsAndAlpha(param0: Insets, param1: number, param2: number): void;
    public getHiddenStateInsets(): Insets;
    public isFinished(): boolean;
    public getCurrentInsets(): Insets;
}
