import State from '../../../androidx/recyclerview/widget/RecyclerView/State';
import View from '../../../android/view/View';
import Recycler from '../../../androidx/recyclerview/widget/RecyclerView/Recycler';
import Class from '../../../java/lang/Class';
export default class LayoutState {
    public static class: Class<LayoutState>;
    public mRecycle: boolean;
    public mStartLine: number;
    public mEndLine: number;
    public mAvailable: number;
    public mCurrentPosition: number;
    public mLayoutDirection: number;
    public mStopInFocusable: boolean;
    public mInfinite: boolean;
    public mItemDirection: number;
    public static LAYOUT_START: number;
    public static INVALID_LAYOUT: number;
    public static ITEM_DIRECTION_HEAD: number;
    public static LAYOUT_END: number;
    public static ITEM_DIRECTION_TAIL: number;
    public constructor();
    public toString(): string;
    public next(param0: Recycler): View;
    public hasMore(param0: State): boolean;
}
