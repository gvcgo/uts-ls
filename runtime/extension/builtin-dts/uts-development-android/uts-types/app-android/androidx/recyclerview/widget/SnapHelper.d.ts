import SmoothScroller from '../../../androidx/recyclerview/widget/RecyclerView/SmoothScroller';
import Scroller from '../../../android/widget/Scroller';
import View from '../../../android/view/View';
import LinearSmoothScroller from '../../../androidx/recyclerview/widget/LinearSmoothScroller';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
import LayoutManager from '../../../androidx/recyclerview/widget/RecyclerView/LayoutManager';
import OnScrollListener from '../../../androidx/recyclerview/widget/RecyclerView/OnScrollListener';
import OnFlingListener from '../../../androidx/recyclerview/widget/RecyclerView/OnFlingListener';
export default class SnapHelper extends OnFlingListener {
    public static class: Class<SnapHelper>;
    public mRecyclerView: RecyclerView;
    public static MILLISECONDS_PER_INCH: number;
    public constructor();
    public attachToRecyclerView(param0: RecyclerView): void;
    public findTargetSnapPosition(param0: LayoutManager, param1: number, param2: number): number;
    public calculateScrollDistance(param0: number, param1: number): number[];
    public snapToTargetExistingView(): void;
    public findSnapView(param0: LayoutManager): View;
    public calculateDistanceToFinalSnap(param0: LayoutManager, param1: View): number[];
    public onFling(param0: number, param1: number): boolean;
    protected createSnapScroller(param0: LayoutManager): LinearSmoothScroller;
    protected createScroller(param0: LayoutManager): SmoothScroller;
}
