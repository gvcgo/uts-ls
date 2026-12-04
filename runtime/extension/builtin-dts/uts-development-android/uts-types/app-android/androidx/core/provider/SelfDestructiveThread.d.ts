import Callable from '../../../java/util/concurrent/Callable';
import Runnable from '../../../java/lang/Runnable';
import HandlerThread from '../../../android/os/HandlerThread';
import Handler from '../../../android/os/Handler';
import Callback from '../../../android/os/Handler/Callback';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ReplyCallback from '../../../androidx/core/provider/SelfDestructiveThread/ReplyCallback';
export default class SelfDestructiveThread {
    public static class: Class<SelfDestructiveThread>;
    static ReplyCallback: typeof ReplyCallback;
    public constructor(param0: string, param1: number, param2: number);
    public onDestruction(): void;
    public isRunning(): boolean;
    public postAndWait<T>(param0: Callable<any>, param1: number): Object;
    public getGeneration(): number;
    public onInvokeRunnable(param0: Runnable): void;
    public postAndReply<T>(param0: Callable<any>, param1: ReplyCallback<any, any>): void;
}
