import Context from '../../../../../android/content/Context';
import Interpolator from '../../../../../android/view/animation/Interpolator';
import ScrollerCompatImpl from '../../../../../com/dcloud/android/v4/widget/ScrollerCompat/ScrollerCompatImpl';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class ScrollerCompat {
    public static class: Class<ScrollerCompat>;
    public mScroller: Object;
    public static IMPL: ScrollerCompatImpl;
    public constructor(param0: Context, param1: Interpolator);
    public getCurrX(): number;
    public abortAnimation(): void;
    public notifyVerticalEdgeReached(param0: number, param1: number, param2: number): void;
    public isOverScrolled(): boolean;
    public fling(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number, param9: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number, param4: number): void;
    public getFinalY(): number;
    public getCurrVelocity(): number;
    public getFinalX(): number;
    public isFinished(): boolean;
    public getCurrY(): number;
    public computeScrollOffset(): boolean;
    public notifyHorizontalEdgeReached(param0: number, param1: number, param2: number): void;
    public fling(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number): void;
    public static create(param0: Context): ScrollerCompat;
    public static create(param0: Context, param1: Interpolator): ScrollerCompat;
}
