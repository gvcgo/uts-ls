import ListBaseViewHolder from '../../../../../../../com/taobao/weex/ui/view/listview/adapter/ListBaseViewHolder';
import Adapter from '../../../../../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import ViewHolder from '../../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import IRecyclerAdapterListener from '../../../../../../../com/taobao/weex/ui/view/listview/adapter/IRecyclerAdapterListener';
import Class from '../../../../../../../java/lang/Class';
import ViewGroup from '../../../../../../../android/view/ViewGroup';
export default class RecyclerViewBaseAdapter<T> extends Adapter {
    public static class: Class<RecyclerViewBaseAdapter<any>>;
    public constructor(param0: IRecyclerAdapterListener<any>);
    public onViewAttachedToWindow(param0: ListBaseViewHolder): void;
    public onCreateViewHolder(param0: ViewGroup, param1: number): ViewHolder;
    public onViewDetachedFromWindow(param0: ViewHolder): void;
    public onViewRecycled(param0: ViewHolder): void;
    public onViewDetachedFromWindow(param0: ListBaseViewHolder): void;
    public getItemId(param0: number): number;
    public onBindViewHolder(param0: ViewHolder, param1: number): void;
    public getItemCount(): number;
    public onFailedToRecycleView(param0: ListBaseViewHolder): boolean;
    public onBindViewHolder(param0: ListBaseViewHolder, param1: number): void;
    public onCreateViewHolder(param0: ViewGroup, param1: number): ListBaseViewHolder;
    public onViewRecycled(param0: ListBaseViewHolder): void;
    public getItemViewType(param0: number): number;
    public onViewAttachedToWindow(param0: ViewHolder): void;
    public onFailedToRecycleView(param0: ViewHolder): boolean;
}
