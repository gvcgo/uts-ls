import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
export default class ConfirmationCallback {
    public static class: Class<ConfirmationCallback>;
    public constructor();
    public onError(param0: Throwable): void;
    public onDismissed(): void;
    public onCanceled(): void;
    public onConfirmed(param0: number[]): void;
}
