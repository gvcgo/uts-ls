import Class from '../../../java/lang/Class';
import Callback from '../../../androidx/appcompat/view/ActionMode/Callback';
import ActionMode from '../../../androidx/appcompat/view/ActionMode';
export default interface AppCompatCallback {
    onWindowStartingSupportActionMode(param0: Callback): ActionMode;
    onSupportActionModeStarted(param0: ActionMode): void;
    onSupportActionModeFinished(param0: ActionMode): void;
}
