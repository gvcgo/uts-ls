import Bundle from '../../../../../android/os/Bundle';
import InputContentInfoCompat from '../../../../../androidx/core/view/inputmethod/InputContentInfoCompat';
import Class from '../../../../../java/lang/Class';
export default interface OnCommitContentListener {
    onCommitContent(param0: InputContentInfoCompat, param1: number, param2: Bundle): boolean;
}
