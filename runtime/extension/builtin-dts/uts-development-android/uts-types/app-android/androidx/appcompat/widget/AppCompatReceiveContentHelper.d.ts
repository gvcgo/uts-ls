import TextView from '../../../android/widget/TextView';
import DragEvent from '../../../android/view/DragEvent';
import OnCommitContentListener from '../../../androidx/core/view/inputmethod/InputConnectionCompat/OnCommitContentListener';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class AppCompatReceiveContentHelper {
    public static class: Class<AppCompatReceiveContentHelper>;
    public static createOnCommitContentListener(param0: View): OnCommitContentListener;
    public static maybeHandleDragEventViaPerformReceiveContent(param0: View, param1: DragEvent): boolean;
    public static tryGetActivity(param0: View): Activity;
    public static maybeHandleMenuActionViaPerformReceiveContent(param0: TextView, param1: number): boolean;
}
