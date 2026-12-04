import Class from '../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../androidx/recyclerview/widget/RecyclerView';
import StaggeredGridLayoutManager from '../../../../../../androidx/recyclerview/widget/StaggeredGridLayoutManager';
export default class ExtendedStaggeredGridLayoutManager extends StaggeredGridLayoutManager {
    public static class: Class<ExtendedStaggeredGridLayoutManager>;
    public constructor(param0: number, param1: number);
    public onItemsRemoved(param0: RecyclerView, param1: number, param2: number): void;
}
