import DragStartHelper from '../../../../androidx/core/view/DragStartHelper';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default interface OnDragStartListener {
    onDragStart(param0: View, param1: DragStartHelper): boolean;
}
