import Menu from '../../../../android/view/Menu';
import Class from '../../../../java/lang/Class';
import ActionMode from '../../../../androidx/appcompat/view/ActionMode';
import MenuItem from '../../../../android/view/MenuItem';
export default interface Callback {
    onActionItemClicked(param0: ActionMode, param1: MenuItem): boolean;
    onCreateActionMode(param0: ActionMode, param1: Menu): boolean;
    onPrepareActionMode(param0: ActionMode, param1: Menu): boolean;
    onDestroyActionMode(param0: ActionMode): void;
}
