import DragEvent from '../../../android/view/DragEvent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnDragListener {
    onDrag(param0: View, param1: DragEvent): boolean;
}
