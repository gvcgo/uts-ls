import Context from '../../../../../android/content/Context';
import OnPageChangeListener from '../../../../../androidx/viewpager/widget/ViewPager/OnPageChangeListener';
import FrameLayout from '../../../../../android/widget/FrameLayout';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import AttributeSet from '../../../../../android/util/AttributeSet';
import MotionEvent from '../../../../../android/view/MotionEvent';
import Canvas from '../../../../../android/graphics/Canvas';
import Paint from '../../../../../android/graphics/Paint';
import Class from '../../../../../java/lang/Class';
import WXCircleViewPager from '../../../../../com/taobao/weex/ui/view/WXCircleViewPager';
export default class WXBaseCircleIndicator extends FrameLayout implements WXGestureObservable {
    public static class: Class<WXBaseCircleIndicator>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    protected onDraw(param0: Canvas): void;
    public getGestureListener(): WXGesture;
    public setRadius(param0: number): void;
    public registerGestureListener(param0: WXGesture): void;
    protected onMeasure(param0: number, param1: number): void;
    public setRealCurrentItem(param0: number): void;
    public getRealCurrentItem(): number;
    public getCount(): number;
    public setFillColor(param0: number): void;
    public setCircleViewPager(param0: WXCircleViewPager): void;
    public setPageColor(param0: number): void;
    public dispatchTouchEvent(param0: MotionEvent): boolean;
}
