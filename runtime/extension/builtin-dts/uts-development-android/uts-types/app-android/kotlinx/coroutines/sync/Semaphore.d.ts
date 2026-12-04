import Continuation from '../../../kotlin/coroutines/Continuation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Semaphore {
    tryAcquire(): boolean;
    release(): void;
    acquire(param0: Continuation<any>): Object | undefined;
    getAvailablePermits(): number;
}
