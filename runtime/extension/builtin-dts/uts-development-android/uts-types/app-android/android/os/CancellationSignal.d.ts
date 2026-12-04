import Class from '../../java/lang/Class';
import OnCancelListener from '../../android/os/CancellationSignal/OnCancelListener';
export default class CancellationSignal {
    public static class: Class<CancellationSignal>;
    static OnCancelListener: typeof OnCancelListener;
    public constructor();
    public throwIfCanceled(): void;
    public setOnCancelListener(param0: OnCancelListener): void;
    public isCanceled(): boolean;
    public cancel(): void;
}
