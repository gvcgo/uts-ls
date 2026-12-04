import Context from '../../../../../android/content/Context';
import Interpolator from '../../../../../android/view/animation/Interpolator';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class ScrollerCompatGingerbread {
    public static class: Class<ScrollerCompatGingerbread>;
    public constructor();
    public static notifyHorizontalEdgeReached(param0: Object, param1: number, param2: number, param3: number): void;
    public static createScroller(param0: Context, param1: Interpolator): Object;
    public static isOverScrolled(param0: Object): boolean;
    public static fling(param0: Object, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number): void;
    public static fling(param0: Object, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number, param10: number): void;
    public static getCurrY(param0: Object): number;
    public static getCurrX(param0: Object): number;
    public static computeScrollOffset(param0: Object): boolean;
    public static getFinalX(param0: Object): number;
    public static notifyVerticalEdgeReached(param0: Object, param1: number, param2: number, param3: number): void;
    public static startScroll(param0: Object, param1: number, param2: number, param3: number, param4: number): void;
    public static startScroll(param0: Object, param1: number, param2: number, param3: number, param4: number, param5: number): void;
    public static isFinished(param0: Object): boolean;
    public static abortAnimation(param0: Object): void;
    public static getFinalY(param0: Object): number;
}
