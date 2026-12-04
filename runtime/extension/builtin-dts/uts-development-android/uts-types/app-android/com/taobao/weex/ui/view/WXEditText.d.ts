import Context from '../../../../../android/content/Context';
import WXGestureObservable from '../../../../../com/taobao/weex/ui/view/gesture/WXGestureObservable';
import WXGesture from '../../../../../com/taobao/weex/ui/view/gesture/WXGesture';
import MotionEvent from '../../../../../android/view/MotionEvent';
import Class from '../../../../../java/lang/Class';
export default class WXEditText extends io.dcloud.common.core.ui.keyboard.DCEditText implements WXGestureObservable {
    public static class: Class<WXEditText>;
    public constructor(param0: Context, param1: string);
    public getGestureListener(): WXGesture;
    public setLines(param0: number): void;
    protected onSizeChanged(param0: number, param1: number, param2: number, param3: number): void;
    public setAllowDisableMovement(param0: boolean): void;
    public registerGestureListener(param0: WXGesture): void;
    public setAllowCopyPaste(param0: boolean): void;
    public onTextContextMenuItem(param0: number): boolean;
    public onTouchEvent(param0: MotionEvent): boolean;
}
