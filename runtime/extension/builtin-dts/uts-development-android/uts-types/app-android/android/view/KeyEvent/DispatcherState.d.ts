import KeyEvent from '../../../android/view/KeyEvent';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DispatcherState {
    public static class: Class<DispatcherState>;
    public constructor();
    public reset(param0: Object): void;
    public performedLongPress(param0: KeyEvent): void;
    public reset(): void;
    public isTracking(param0: KeyEvent): boolean;
    public startTracking(param0: KeyEvent, param1: Object): void;
    public handleUpEvent(param0: KeyEvent): void;
}
