import ViewHolder from '../../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../../../../java/lang/Class';
import ViewGroup from '../../../../../../../android/view/ViewGroup';
export default interface IRecyclerAdapterListener<T> {
    onCreateViewHolder(param0: ViewGroup, param1: number): ViewHolder;
    onViewRecycled(param0: ViewHolder): void;
    getItemId(param0: number): number;
    onBindViewHolder(param0: ViewHolder, param1: number): void;
    getItemCount(): number;
    getItemViewType(param0: number): number;
    onFailedToRecycleView(param0: ViewHolder): boolean;
}
