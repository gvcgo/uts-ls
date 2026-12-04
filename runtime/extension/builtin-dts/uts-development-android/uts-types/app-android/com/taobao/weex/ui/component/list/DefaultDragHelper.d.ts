import EventTrigger from '../../../../../../com/taobao/weex/ui/component/list/EventTrigger';
import DragHelper from '../../../../../../com/taobao/weex/ui/component/list/DragHelper';
import List from '../../../../../../java/util/List';
import ItemTouchHelper from '../../../../../../androidx/recyclerview/widget/ItemTouchHelper';
import Map from '../../../../../../java/util/Map';
import ViewHolder from '../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../../../java/lang/Class';
import RecyclerView from '../../../../../../androidx/recyclerview/widget/RecyclerView';
import WXComponent from '../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class DefaultDragHelper implements DragHelper {
    public static class: Class<DefaultDragHelper>;
    public constructor(param0: List<any>, param1: RecyclerView, param2: EventTrigger);
    public onDragEnd(param0: WXComponent<any>, param1: number, param2: number): void;
    public isDraggable(): boolean;
    public setDragExcluded(param0: ViewHolder, param1: boolean): void;
    public isDragExcluded(param0: ViewHolder): boolean;
    public onDragging(param0: number, param1: number): void;
    public isLongPressDragEnabled(): boolean;
    public onDragStart(param0: WXComponent<any>, param1: number): void;
    public startDrag(param0: ViewHolder): void;
    public setDraggable(param0: boolean): void;
    public setLongPressDragEnabled(param0: boolean): void;
}
