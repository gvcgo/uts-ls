import Class from '../../../../java/lang/Class';
import InputMethodSession from '../../../../android/view/inputmethod/InputMethodSession';
export default interface SessionCallback {
    sessionCreated(param0: InputMethodSession): void;
}
