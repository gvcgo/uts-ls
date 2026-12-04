import Context from '../../../../android/content/Context';
import OnStateChangeListener from '../../../../com/dcloud/android/widget/SlideLayout/OnStateChangeListener';
import Scroller from '../../../../android/widget/Scroller';
import VelocityTracker from '../../../../android/view/VelocityTracker';
import JSONObject from '../../../../org/json/JSONObject';
import AbsoluteLayout from '../../../../android/widget/AbsoluteLayout';
import MotionEvent from '../../../../android/view/MotionEvent';
import Class from '../../../../java/lang/Class';
export default class SlideLayout extends AbsoluteLayout {
    public static class: Class<SlideLayout>;
    public isRightSlide: boolean;
    public isSlideOpen: boolean;
    public isLeftSlide: boolean;
    static OnStateChangeListener: typeof OnStateChangeListener;
    public constructor(param0: Context);
    public setHeight(param0: number): void;
    public clearChildrenCache(): void;
    public setOnStateChangeListener(param0: OnStateChangeListener): void;
    public onInterceptTouchEvent(param0: MotionEvent): boolean;
    public setOffset(param0: string, param1: string, param2: number): void;
    public onTouchEvent(param0: MotionEvent): boolean;
    public setWidth(param0: number): void;
    public upSlideTo(param0: number): void;
    public enableChildrenCache(): void;
    public initSlideInfo(param0: JSONObject, param1: number, param2: number): void;
    public setInterceptTouchEventEnabled(param0: boolean): void;
    public reset(): void;
    public computeScroll(): void;
}
