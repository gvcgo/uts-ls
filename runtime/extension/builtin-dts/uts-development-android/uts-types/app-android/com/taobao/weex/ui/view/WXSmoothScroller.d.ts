import Context from '../../../../../android/content/Context';
import Scroller from '../../../../../android/widget/Scroller';
import Interpolator from '../../../../../android/view/animation/Interpolator';
import Class from '../../../../../java/lang/Class';
export default class WXSmoothScroller extends Scroller {
    public static class: Class<WXSmoothScroller>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: Interpolator, param2: boolean);
    public constructor(param0: Context, param1: Interpolator);
    public setScrollDurationFactor(param0: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number): void;
    public startScroll(param0: number, param1: number, param2: number, param3: number, param4: number): void;
}
