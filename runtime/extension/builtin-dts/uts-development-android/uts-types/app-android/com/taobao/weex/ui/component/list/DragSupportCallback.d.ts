import DragHelper from '../../../../../../com/taobao/weex/ui/component/list/DragHelper';
import Callback from '../../../../../../androidx/recyclerview/widget/ItemTouchHelper/Callback';
import ViewHolder from '../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../androidx/recyclerview/widget/RecyclerView';
export default class DragSupportCallback extends Callback {
    public static class: Class<DragSupportCallback>;
    public constructor(param0: DragHelper);
    public constructor(param0: DragHelper, param1: boolean);
    public clearView(param0: RecyclerView, param1: ViewHolder): void;
    public isItemViewSwipeEnabled(): boolean;
    public isLongPressDragEnabled(): boolean;
    public onMove(param0: RecyclerView, param1: ViewHolder, param2: ViewHolder): boolean;
    public onSwiped(param0: ViewHolder, param1: number): void;
    public onSelectedChanged(param0: ViewHolder, param1: number): void;
    public getMovementFlags(param0: RecyclerView, param1: ViewHolder): number;
}
