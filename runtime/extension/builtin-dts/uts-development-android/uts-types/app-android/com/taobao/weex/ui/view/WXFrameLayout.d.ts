import Context from '../../../../../android/content/Context';
import IRenderStatus from '../../../../../com/taobao/weex/ui/view/IRenderStatus';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import IRenderResult from '../../../../../com/taobao/weex/ui/view/IRenderResult';
import MotionEvent from '../../../../../android/view/MotionEvent';
import WXDiv from '../../../../../com/taobao/weex/ui/component/WXDiv';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Canvas from '../../../../../android/graphics/Canvas';
import Class from '../../../../../java/lang/Class';
import BaseFrameLayout from '../../../../../com/taobao/weex/ui/view/BaseFrameLayout';
import WeakReference from '../../../../../java/lang/ref/WeakReference';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class WXFrameLayout extends BaseFrameLayout implements WXGestureObservable, IRenderStatus, IRenderResult {
    public static class: Class<WXFrameLayout>;
    public constructor(param0: Context);
    public holdComponent(param0: WXComponent<any>): void;
    public getGestureListener(): WXGesture;
    protected dispatchDraw(param0: Canvas): void;
    public getComponent(): WXDiv;
    public registerGestureListener(param0: WXGesture): void;
    public notifyLayerOverFlow(): void;
    public holdComponent(param0: WXDiv): void;
    public onInterceptTouchEvent(param0: MotionEvent): boolean;
    public getComponent(): WXComponent<any>;
    public dispatchTouchEvent(param0: MotionEvent): boolean;
}
