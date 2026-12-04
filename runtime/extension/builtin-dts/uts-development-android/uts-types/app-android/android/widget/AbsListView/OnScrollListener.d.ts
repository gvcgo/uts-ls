import AbsListView from '../../../android/widget/AbsListView';
import Class from '../../../java/lang/Class';
export default interface OnScrollListener {
    static SCROLL_STATE_TOUCH_SCROLL: number;
    static SCROLL_STATE_IDLE: number;
    static SCROLL_STATE_FLING: number;
    onScrollStateChanged(param0: AbsListView, param1: number): void;
    onScroll(param0: AbsListView, param1: number, param2: number, param3: number): void;
}
