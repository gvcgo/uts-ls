import InputConnection from '../../../android/view/inputmethod/InputConnection';
import IBinder from '../../../android/os/IBinder';
import InputMethodSubtype from '../../../android/view/inputmethod/InputMethodSubtype';
import Class from '../../../java/lang/Class';
import ResultReceiver from '../../../android/os/ResultReceiver';
import InputBinding from '../../../android/view/inputmethod/InputBinding';
import SessionCallback from '../../../android/view/inputmethod/InputMethod/SessionCallback';
import EditorInfo from '../../../android/view/inputmethod/EditorInfo';
import InputMethodSession from '../../../android/view/inputmethod/InputMethodSession';
export default interface InputMethod {
    static SERVICE_INTERFACE: string;
    static SHOW_EXPLICIT: number;
    static SHOW_FORCED: number;
    static SERVICE_META_DATA: string;
    static SessionCallback: typeof SessionCallback;
    changeInputMethodSubtype(param0: InputMethodSubtype): void;
    restartInput(param0: InputConnection, param1: EditorInfo): void;
    bindInput(param0: InputBinding): void;
    showSoftInput(param0: number, param1: ResultReceiver): void;
    unbindInput(): void;
    startInput(param0: InputConnection, param1: EditorInfo): void;
    attachToken(param0: IBinder): void;
    createSession(param0: SessionCallback): void;
    setSessionEnabled(param0: InputMethodSession, param1: boolean): void;
    revokeSession(param0: InputMethodSession): void;
    hideSoftInput(param0: number, param1: ResultReceiver): void;
}
