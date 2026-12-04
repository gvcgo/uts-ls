import MotionEvent from '../../../../android/view/MotionEvent';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
import OnItemTouchListener from '../../../../androidx/recyclerview/widget/RecyclerView/OnItemTouchListener';
export default class SimpleOnItemTouchListener implements OnItemTouchListener {
    public static class: Class<SimpleOnItemTouchListener>;
    public constructor();
    public onRequestDisallowInterceptTouchEvent(param0: boolean): void;
    public onInterceptTouchEvent(param0: RecyclerView, param1: MotionEvent): boolean;
    public onTouchEvent(param0: RecyclerView, param1: MotionEvent): void;
}
