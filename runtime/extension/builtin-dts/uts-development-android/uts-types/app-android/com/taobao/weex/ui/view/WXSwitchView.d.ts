import Context from '../../../../../android/content/Context';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import SwitchCompat from '../../../../../androidx/appcompat/widget/SwitchCompat';
import MotionEvent from '../../../../../android/view/MotionEvent';
import Class from '../../../../../java/lang/Class';
export default class WXSwitchView extends SwitchCompat implements WXGestureObservable {
    public static class: Class<WXSwitchView>;
    public constructor(param0: Context);
    public registerGestureListener(param0: WXGesture): void;
    public getGestureListener(): WXGesture;
    public onTouchEvent(param0: MotionEvent): boolean;
}
