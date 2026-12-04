import WindowMetrics from '../../android/view/WindowMetrics';
import Executor from '../../java/util/concurrent/Executor';
import InvalidDisplayException from '../../android/view/WindowManager/InvalidDisplayException';
import Consumer from '../../java/util/function/Consumer';
import BadTokenException from '../../android/view/WindowManager/BadTokenException';
import LayoutParams from '../../android/view/WindowManager/LayoutParams';
import View from '../../android/view/View';
import Display from '../../android/view/Display';
import Class from '../../java/lang/Class';
import ViewManager from '../../android/view/ViewManager';
export default interface WindowManager extends ViewManager {
    static LayoutParams: typeof LayoutParams;
    static InvalidDisplayException: typeof InvalidDisplayException;
    static BadTokenException: typeof BadTokenException;
    addCrossWindowBlurEnabledListener(param0: Executor, param1: Consumer<any>): void;
    removeCrossWindowBlurEnabledListener(param0: Consumer<any>): void;
    addCrossWindowBlurEnabledListener(param0: Consumer<any>): void;
    getCurrentWindowMetrics(): WindowMetrics;
    isCrossWindowBlurEnabled(): boolean;
    removeViewImmediate(param0: View): void;
    getMaximumWindowMetrics(): WindowMetrics;
    getDefaultDisplay(): Display;
}
