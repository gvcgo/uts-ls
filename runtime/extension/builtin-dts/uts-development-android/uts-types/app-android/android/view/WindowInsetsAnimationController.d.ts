import Insets from '../../android/graphics/Insets';
import Class from '../../java/lang/Class';
export default interface WindowInsetsAnimationController {
    getCurrentFraction(): number;
    getCurrentInsets(): Insets;
    getTypes(): number;
    getShownStateInsets(): Insets;
    isCancelled(): boolean;
    getCurrentAlpha(): number;
    getHiddenStateInsets(): Insets;
    setInsetsAndAlpha(param0: Insets, param1: number, param2: number): void;
    isReady(): boolean;
    finish(param0: boolean): void;
    isFinished(): boolean;
}
