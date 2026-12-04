import MotionEvent from '../../../../android/view/MotionEvent';
import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
export default interface OnItemTouchListener {
    onRequestDisallowInterceptTouchEvent(param0: boolean): void;
    onInterceptTouchEvent(param0: RecyclerView, param1: MotionEvent): boolean;
    onTouchEvent(param0: RecyclerView, param1: MotionEvent): void;
}
