import Bundle from '../../../android/os/Bundle';
import Dialog from '../../../android/app/Dialog';
import Class from '../../../java/lang/Class';
import DialogFragment from '../../../androidx/fragment/app/DialogFragment';
export default class AppCompatDialogFragment extends DialogFragment {
    public static class: Class<AppCompatDialogFragment>;
    public constructor();
    public onCreateDialog(param0: Bundle): Dialog;
    public setupDialog(param0: Dialog, param1: number): void;
}
