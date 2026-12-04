import PrintWriter from '../../java/io/PrintWriter';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class TokenWatcher {
    public static class: Class<TokenWatcher>;
    public constructor(param0: Handler, param1: string);
    public dump(param0: PrintWriter): void;
    public dump(): void;
    public release(param0: IBinder): void;
    public acquired(): void;
    public released(): void;
    public acquire(param0: IBinder, param1: string): void;
    public isAcquired(): boolean;
    public cleanup(param0: IBinder, param1: boolean): void;
}
