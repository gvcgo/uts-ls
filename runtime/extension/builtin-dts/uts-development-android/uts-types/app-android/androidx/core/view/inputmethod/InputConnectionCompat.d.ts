import Bundle from '../../../../android/os/Bundle';
import InputConnection from '../../../../android/view/inputmethod/InputConnection';
import OnCommitContentListener from '../../../../androidx/core/view/inputmethod/InputConnectionCompat/OnCommitContentListener';
import InputContentInfoCompat from '../../../../androidx/core/view/inputmethod/InputContentInfoCompat';
import Class from '../../../../java/lang/Class';
import EditorInfo from '../../../../android/view/inputmethod/EditorInfo';
export default class InputConnectionCompat {
    public static class: Class<InputConnectionCompat>;
    public static INPUT_CONTENT_GRANT_READ_URI_PERMISSION: number;
    static OnCommitContentListener: typeof OnCommitContentListener;
    public constructor();
    public static handlePerformPrivateCommand(param0: string, param1: Bundle, param2: OnCommitContentListener): boolean;
    public static commitContent(param0: InputConnection, param1: EditorInfo, param2: InputContentInfoCompat, param3: number, param4: Bundle): boolean;
    public static createWrapper(param0: InputConnection, param1: EditorInfo, param2: OnCommitContentListener): InputConnection;
}
