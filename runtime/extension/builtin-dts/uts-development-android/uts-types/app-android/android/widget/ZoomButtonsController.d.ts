import OnTouchListener from '../../android/view/View/OnTouchListener';
import MotionEvent from '../../android/view/MotionEvent';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import OnZoomListener from '../../android/widget/ZoomButtonsController/OnZoomListener';
import ViewGroup from '../../android/view/ViewGroup';
export default class ZoomButtonsController implements OnTouchListener {
    public static class: Class<ZoomButtonsController>;
    static OnZoomListener: typeof OnZoomListener;
    public constructor(param0: View);
    public setFocusable(param0: boolean): void;
    public setOnZoomListener(param0: OnZoomListener): void;
    public onTouch(param0: View, param1: MotionEvent): boolean;
    public setVisible(param0: boolean): void;
    public getZoomControls(): View;
    public isAutoDismissed(): boolean;
    public getContainer(): ViewGroup;
    public setZoomOutEnabled(param0: boolean): void;
    public setAutoDismissed(param0: boolean): void;
    public setZoomInEnabled(param0: boolean): void;
    public isVisible(): boolean;
    public setZoomSpeed(param0: number): void;
}
