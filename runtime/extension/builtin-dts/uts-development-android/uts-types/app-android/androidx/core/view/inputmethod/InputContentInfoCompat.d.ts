import Uri from '../../../../android/net/Uri';
import ClipDescription from '../../../../android/content/ClipDescription';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import InputContentInfoCompatImpl from '../../../../androidx/core/view/inputmethod/InputContentInfoCompat/InputContentInfoCompatImpl';
export default class InputContentInfoCompat {
    public static class: Class<InputContentInfoCompat>;
    public constructor(param0: Uri, param1: ClipDescription, param2: Uri);
    public getContentUri(): Uri;
    public unwrap(): Object;
    public releasePermission(): void;
    public requestPermission(): void;
    public getLinkUri(): Uri;
    public getDescription(): ClipDescription;
    public static wrap(param0: Object): InputContentInfoCompat;
}
