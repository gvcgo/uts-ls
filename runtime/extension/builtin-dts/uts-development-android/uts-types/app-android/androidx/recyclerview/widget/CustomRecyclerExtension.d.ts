import Companion from '../../../androidx/recyclerview/widget/CustomRecyclerExtension/Companion';
import ViewCacheExtension from '../../../androidx/recyclerview/widget/RecyclerView/ViewCacheExtension';
import Recycler from '../../../androidx/recyclerview/widget/RecyclerView/Recycler';
import CustomRecyclerViewBase from '../../../androidx/recyclerview/widget/CustomRecyclerViewBase';
import ArrayList from '../../../java/util/ArrayList';
import View from '../../../android/view/View';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
export default class CustomRecyclerExtension extends ViewCacheExtension {
    public static class: Class<CustomRecyclerExtension>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: CustomRecyclerViewBase, param1: string, param2: io.dcloud.uniapp.ui.view.list.NodePositionHelper);
    public getViewForPositionAndType(param0: Recycler, param1: number, param2: number): View | undefined;
    protected findInAttachedScrap(param0: Recycler, param1: number, param2: number): View | undefined;
    protected isTheBestHolder(param0: number, param1: number, param2: ViewHolder): boolean;
    public getCurrentPosition(): number;
}
