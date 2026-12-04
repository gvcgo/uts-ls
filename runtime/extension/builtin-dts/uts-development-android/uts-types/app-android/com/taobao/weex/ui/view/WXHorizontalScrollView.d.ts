import Context from '../../../../../android/content/Context';
import Rect from '../../../../../android/graphics/Rect';
import HorizontalScrollView from '../../../../../android/widget/HorizontalScrollView';
import List from '../../../../../java/util/List';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import AttributeSet from '../../../../../android/util/AttributeSet';
import ScrollViewListener from '../../../../../com/taobao/weex/ui/view/WXHorizontalScrollView/ScrollViewListener';
import MotionEvent from '../../../../../android/view/MotionEvent';
import IWXScroller from '../../../../../com/taobao/weex/ui/view/IWXScroller';
import Class from '../../../../../java/lang/Class';
export default class WXHorizontalScrollView extends HorizontalScrollView implements IWXScroller, WXGestureObservable {
    public static class: Class<WXHorizontalScrollView>;
    static ScrollViewListener: typeof ScrollViewListener;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public isScrollable(): boolean;
    public getGestureListener(): WXGesture;
    public destroy(): void;
    public setScrollViewListener(param0: ScrollViewListener): void;
    protected onScrollChanged(param0: number, param1: number, param2: number, param3: number): void;
    public setScrollable(param0: boolean): void;
    public registerGestureListener(param0: WXGesture): void;
    public removeScrollViewListener(param0: ScrollViewListener): void;
    public getContentFrame(): Rect;
    public addScrollViewListener(param0: ScrollViewListener): void;
    public dispatchTouchEvent(param0: MotionEvent): boolean;
    public onTouchEvent(param0: MotionEvent): boolean;
}
