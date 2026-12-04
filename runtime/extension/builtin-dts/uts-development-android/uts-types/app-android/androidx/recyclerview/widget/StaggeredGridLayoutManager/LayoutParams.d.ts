import MarginLayoutParams from '../../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../../android/content/Context';
import LayoutParams from '../../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../../android/util/AttributeSet';
import LayoutParams from '../../../../androidx/recyclerview/widget/RecyclerView/LayoutParams';
import Class from '../../../../java/lang/Class';
import Span from '../../../../androidx/recyclerview/widget/StaggeredGridLayoutManager/Span';
export default class LayoutParams extends LayoutParams {
    public static class: Class<LayoutParams>;
    public mFullSpan: boolean;
    public mSpan: Span;
    public static INVALID_SPAN_ID: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public constructor(param0: LayoutParams);
    public setFullSpan(param0: boolean): void;
    public isFullSpan(): boolean;
    public getSpanIndex(): number;
}
