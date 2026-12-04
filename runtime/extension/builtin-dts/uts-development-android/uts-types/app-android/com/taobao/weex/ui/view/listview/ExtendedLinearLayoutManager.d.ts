import Context from '../../../../../../android/content/Context';
import State from '../../../../../../androidx/recyclerview/widget/RecyclerView/State';
import SmoothScroller from '../../../../../../androidx/recyclerview/widget/RecyclerView/SmoothScroller';
import Recycler from '../../../../../../androidx/recyclerview/widget/RecyclerView/Recycler';
import Class from '../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../androidx/recyclerview/widget/RecyclerView';
import LinearLayoutManager from '../../../../../../androidx/recyclerview/widget/LinearLayoutManager';
import OnSmoothScrollEndListener from '../../../../../../com/taobao/weex/ui/view/listview/ExtendedLinearLayoutManager/OnSmoothScrollEndListener';
export default class ExtendedLinearLayoutManager extends LinearLayoutManager {
    public static class: Class<ExtendedLinearLayoutManager>;
    static OnSmoothScrollEndListener: typeof OnSmoothScrollEndListener;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number, param2: boolean);
    public smoothScrollToPosition(param0: RecyclerView, param1: State, param2: number): void;
    public setOnScrollEndListener(param0: OnSmoothScrollEndListener): void;
    public scrollVerticallyBy(param0: number, param1: Recycler, param2: State): number;
    public supportsPredictiveItemAnimations(): boolean;
    public onLayoutChildren(param0: Recycler, param1: State): void;
}
