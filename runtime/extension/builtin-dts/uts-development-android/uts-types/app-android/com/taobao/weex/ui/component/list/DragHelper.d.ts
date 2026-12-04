import ViewHolder from '../../../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../../../java/lang/Class';
import WXComponent from '../../../../../../com/taobao/weex/ui/component/WXComponent';
export default interface DragHelper {
    startDrag(param0: ViewHolder): void;
    setDraggable(param0: boolean): void;
    onDragEnd(param0: WXComponent<any>, param1: number, param2: number): void;
    isDraggable(): boolean;
    setDragExcluded(param0: ViewHolder, param1: boolean): void;
    setLongPressDragEnabled(param0: boolean): void;
    isDragExcluded(param0: ViewHolder): boolean;
    onDragging(param0: number, param1: number): void;
    isLongPressDragEnabled(): boolean;
    onDragStart(param0: WXComponent<any>, param1: number): void;
}
