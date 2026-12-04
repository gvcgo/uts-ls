import ActionMode from '../../../android/view/ActionMode';
import Callback from '../../../android/view/ActionMode/Callback';
import Class from '../../../java/lang/Class';
export default interface MultiChoiceModeListener extends Callback {
    onItemCheckedStateChanged(param0: ActionMode, param1: number, param2: number, param3: boolean): void;
}
