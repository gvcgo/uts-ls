import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import CustomRecyclerViewBase from '../../../androidx/recyclerview/widget/CustomRecyclerViewBase';
import Class from '../../../java/lang/Class';
import CustomItemTypeHelper from '../../../androidx/recyclerview/widget/CustomItemTypeHelper';
export default class UniRecyclerBase extends CustomRecyclerViewBase {
    public static class: Class<UniRecyclerBase>;
    public constructor(param0: Context, param1: string);
    public constructor(param0: Context, param1: string, param2: AttributeSet);
    public updateItemType(param0: number, param1: number, param2: io.dcloud.uniapp.dom.node.list.ListItemNode | undefined): void;
    public initRecyclerViewBase(param0: string, param1: string, param2: CustomRecyclerViewBase, param3: number, param4: io.dcloud.uniapp.ui.view.list.NodePositionHelper): void;
}
