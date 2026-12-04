import ActionMode from '../../../android/view/ActionMode';
import Menu from '../../../android/view/Menu';
import Class from '../../../java/lang/Class';
import MenuItem from '../../../android/view/MenuItem';
export default interface Callback {
    onCreateActionMode(param0: ActionMode, param1: Menu): boolean;
    onActionItemClicked(param0: ActionMode, param1: MenuItem): boolean;
    onDestroyActionMode(param0: ActionMode): void;
    onPrepareActionMode(param0: ActionMode, param1: Menu): boolean;
}
