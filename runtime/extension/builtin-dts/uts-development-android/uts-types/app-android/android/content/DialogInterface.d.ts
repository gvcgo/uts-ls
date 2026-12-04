import OnKeyListener from '../../android/content/DialogInterface/OnKeyListener';
import OnMultiChoiceClickListener from '../../android/content/DialogInterface/OnMultiChoiceClickListener';
import OnDismissListener from '../../android/content/DialogInterface/OnDismissListener';
import OnClickListener from '../../android/content/DialogInterface/OnClickListener';
import OnCancelListener from '../../android/content/DialogInterface/OnCancelListener';
import Class from '../../java/lang/Class';
import OnShowListener from '../../android/content/DialogInterface/OnShowListener';
export default interface DialogInterface {
    static BUTTON_NEUTRAL: number;
    static BUTTON_POSITIVE: number;
    static BUTTON1: number;
    static BUTTON2: number;
    static BUTTON3: number;
    static BUTTON_NEGATIVE: number;
    static OnMultiChoiceClickListener: typeof OnMultiChoiceClickListener;
    static OnDismissListener: typeof OnDismissListener;
    static OnShowListener: typeof OnShowListener;
    static OnClickListener: typeof OnClickListener;
    static OnKeyListener: typeof OnKeyListener;
    static OnCancelListener: typeof OnCancelListener;
    dismiss(): void;
    cancel(): void;
}
