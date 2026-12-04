import OnTouchListener from '../../../../android/view/View/OnTouchListener';
import MotionEvent from '../../../../android/view/MotionEvent';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default class TouchInterceptorListener implements OnTouchListener {
    public static class: Class<TouchInterceptorListener>;
    public constructor(param0: boolean);
    public setInterceptor(param0: boolean): void;
    public onTouch(param0: View, param1: MotionEvent): boolean;
    public getInterceptor(): boolean;
}
