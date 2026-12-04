import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnHierarchyChangeListener {
    onChildViewAdded(param0: View, param1: View): void;
    onChildViewRemoved(param0: View, param1: View): void;
}
