import ViewHolder from '../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../java/lang/Class';
export default interface RecyclerListener {
    onViewRecycled(param0: ViewHolder): void;
}
