import OnTouchListener from '../../../android/view/View/OnTouchListener';
import OnDragStartListener from '../../../androidx/core/view/DragStartHelper/OnDragStartListener';
import MotionEvent from '../../../android/view/MotionEvent';
import View from '../../../android/view/View';
import Point from '../../../android/graphics/Point';
import Class from '../../../java/lang/Class';
import OnLongClickListener from '../../../android/view/View/OnLongClickListener';
export default class DragStartHelper {
    public static class: Class<DragStartHelper>;
    static OnDragStartListener: typeof OnDragStartListener;
    public constructor(param0: View, param1: OnDragStartListener);
    public getTouchPosition(param0: Point): void;
    public onTouch(param0: View, param1: MotionEvent): boolean;
    public detach(): void;
    public onLongClick(param0: View): boolean;
    public attach(): void;
}
