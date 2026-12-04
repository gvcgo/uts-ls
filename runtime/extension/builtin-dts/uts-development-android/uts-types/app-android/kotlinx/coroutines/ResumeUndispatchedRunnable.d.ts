import CancellableContinuation from '../../kotlinx/coroutines/CancellableContinuation';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import Runnable from '../../java/lang/Runnable';
export default class ResumeUndispatchedRunnable implements Runnable {
    public static class: Class<ResumeUndispatchedRunnable>;
    public constructor(param0: CoroutineDispatcher, param1: CancellableContinuation<any>);
    public run(): void;
}
