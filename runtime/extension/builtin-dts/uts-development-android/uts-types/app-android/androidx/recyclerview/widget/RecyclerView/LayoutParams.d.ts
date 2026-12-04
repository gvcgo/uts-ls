import MarginLayoutParams from '../../../../android/view/ViewGroup/MarginLayoutParams';
import Context from '../../../../android/content/Context';
import Rect from '../../../../android/graphics/Rect';
import LayoutParams from '../../../../android/view/ViewGroup/LayoutParams';
import AttributeSet from '../../../../android/util/AttributeSet';
import ViewHolder from '../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../java/lang/Class';
export default class LayoutParams extends MarginLayoutParams {
    public static class: Class<LayoutParams>;
    public mInsetsDirty: boolean;
    public mDecorInsets: Rect;
    public mPendingInvalidate: boolean;
    public mViewHolder: ViewHolder;
    public constructor(param0: number, param1: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: LayoutParams);
    public constructor(param0: MarginLayoutParams);
    public constructor(param0: LayoutParams);
    public getViewPosition(): number;
    public getViewAdapterPosition(): number;
    public getAbsoluteAdapterPosition(): number;
    public isItemRemoved(): boolean;
    public isItemChanged(): boolean;
    public getViewLayoutPosition(): number;
    public viewNeedsUpdate(): boolean;
    public isViewInvalid(): boolean;
    public getBindingAdapterPosition(): number;
}
