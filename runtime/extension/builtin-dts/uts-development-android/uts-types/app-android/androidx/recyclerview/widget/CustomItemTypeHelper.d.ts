import Recycler from '../../../androidx/recyclerview/widget/RecyclerView/Recycler';
import CustomRecyclerViewBase from '../../../androidx/recyclerview/widget/CustomRecyclerViewBase';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
import ArrayList from '../../../java/util/ArrayList';
export default class CustomItemTypeHelper {
    public static class: Class<CustomItemTypeHelper>;
    public recyclerView: CustomRecyclerViewBase;
    public constructor(param0: CustomRecyclerViewBase);
    public updateItemType(param0: number, param1: number, param2: io.dcloud.uniapp.dom.node.list.ListItemNode): void;
}
