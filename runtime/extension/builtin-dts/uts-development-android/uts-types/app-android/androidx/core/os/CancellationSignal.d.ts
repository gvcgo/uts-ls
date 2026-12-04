import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import OnCancelListener from '../../../androidx/core/os/CancellationSignal/OnCancelListener';
export default class CancellationSignal {
    public static class: Class<CancellationSignal>;
    static OnCancelListener: typeof OnCancelListener;
    public constructor();
    public setOnCancelListener(param0: OnCancelListener): void;
    public throwIfCanceled(): void;
    public isCanceled(): boolean;
    public cancel(): void;
    public getCancellationSignalObject(): Object;
}
