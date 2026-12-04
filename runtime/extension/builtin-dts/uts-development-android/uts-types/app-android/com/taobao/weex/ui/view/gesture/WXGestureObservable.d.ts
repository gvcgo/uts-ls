import WXGesture from '../../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import Class from '../../../../../../java/lang/Class';
export default interface WXGestureObservable {
    registerGestureListener(param0: WXGesture): void;
    getGestureListener(): WXGesture;
}
