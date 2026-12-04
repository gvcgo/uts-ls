import PrintWriter from '../../java/io/PrintWriter';
import Callback from '../../android/view/KeyEvent/Callback';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import IBinder from '../../android/os/IBinder';
import AbstractInputMethodImpl from '../../android/inputmethodservice/AbstractInputMethodService/AbstractInputMethodImpl';
import AbstractInputMethodSessionImpl from '../../android/inputmethodservice/AbstractInputMethodService/AbstractInputMethodSessionImpl';
import MotionEvent from '../../android/view/MotionEvent';
import FileDescriptor from '../../java/io/FileDescriptor';
import DispatcherState from '../../android/view/KeyEvent/DispatcherState';
import Class from '../../java/lang/Class';
export default class AbstractInputMethodService extends Service implements Callback {
    public static class: Class<AbstractInputMethodService>;
    public constructor();
    public onCreateInputMethodInterface(): AbstractInputMethodImpl;
    protected dump(param0: FileDescriptor, param1: PrintWriter, param2: string[]): void;
    public getKeyDispatcherState(): DispatcherState;
    public onTrackballEvent(param0: MotionEvent): boolean;
    public onCreateInputMethodSessionInterface(): AbstractInputMethodSessionImpl;
    public onBind(param0: Intent): IBinder;
    public onGenericMotionEvent(param0: MotionEvent): boolean;
    public isUiContext(): boolean;
}
