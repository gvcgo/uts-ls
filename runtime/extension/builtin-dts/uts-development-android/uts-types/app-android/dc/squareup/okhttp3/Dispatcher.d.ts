import List from '../../../java/util/List';
import AsyncCall from '../../../dc/squareup/okhttp3/RealCall/AsyncCall';
import RealCall from '../../../dc/squareup/okhttp3/RealCall';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Deque from '../../../java/util/Deque';
import Runnable from '../../../java/lang/Runnable';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
export default class Dispatcher {
    public static class: Class<Dispatcher>;
    public static $assertionsDisabled: boolean;
    public constructor();
    public constructor(param0: ExecutorService);
    public setMaxRequestsPerHost(param0: number): void;
    public setIdleCallback(param0: Runnable): void;
    public cancelAll(): void;
    public enqueue(param0: AsyncCall): void;
    public queuedCalls(): List<any>;
    public runningCalls(): List<any>;
    public getMaxRequests(): number;
    public runningCallsCount(): number;
    public queuedCallsCount(): number;
    public getMaxRequestsPerHost(): number;
    public finished(param0: AsyncCall): void;
    public setMaxRequests(param0: number): void;
    public executorService(): ExecutorService;
    public finished(param0: RealCall): void;
    public executed(param0: RealCall): void;
}
