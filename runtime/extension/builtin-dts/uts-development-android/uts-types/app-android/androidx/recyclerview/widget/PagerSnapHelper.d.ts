import SmoothScroller from '../../../androidx/recyclerview/widget/RecyclerView/SmoothScroller';
import OrientationHelper from '../../../androidx/recyclerview/widget/OrientationHelper';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import SnapHelper from '../../../androidx/recyclerview/widget/SnapHelper';
import LayoutManager from '../../../androidx/recyclerview/widget/RecyclerView/LayoutManager';
export default class PagerSnapHelper extends SnapHelper {
    public static class: Class<PagerSnapHelper>;
    public constructor();
    public findTargetSnapPosition(param0: LayoutManager, param1: number, param2: number): number;
    public findSnapView(param0: LayoutManager): View;
    public calculateDistanceToFinalSnap(param0: LayoutManager, param1: View): number[];
    protected createScroller(param0: LayoutManager): SmoothScroller;
}
