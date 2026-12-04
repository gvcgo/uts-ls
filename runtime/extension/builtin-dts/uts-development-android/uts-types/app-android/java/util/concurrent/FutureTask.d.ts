import Throwable from '../../../java/lang/Throwable';
import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import RunnableFuture from '../../../java/util/concurrent/RunnableFuture';
import Callable from '../../../java/util/concurrent/Callable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class FutureTask<V> implements RunnableFuture {
    public static class: Class<FutureTask<any>>;
    public constructor(param0: Callable<any>);
    public constructor(param0: Runnable, param1: Object);
    protected setException(param0: Throwable): void;
    protected runAndReset(): boolean;
    public isDone(): boolean;
    public get(param0: number, param1: TimeUnit): Object;
    public run(): void;
    public isCancelled(): boolean;
    protected done(): void;
    public cancel(param0: boolean): boolean;
    protected set(param0: Object): void;
    public get(): Object;
}
