import ContextMenu from '../../../android/view/ContextMenu';
import ContextMenuInfo from '../../../android/view/ContextMenu/ContextMenuInfo';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnCreateContextMenuListener {
    onCreateContextMenu(param0: ContextMenu, param1: View, param2: ContextMenuInfo): void;
}
