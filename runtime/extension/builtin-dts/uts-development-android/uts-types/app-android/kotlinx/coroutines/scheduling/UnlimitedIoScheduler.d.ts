import Class from '../../../java/lang/Class';
import CoroutineDispatcher from '../../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
export default class UnlimitedIoScheduler extends CoroutineDispatcher {
    public static class: Class<UnlimitedIoScheduler>;
    public static INSTANCE: UnlimitedIoScheduler;
    public static dispatch(param0: CoroutineContext, param1: Runnable): void;
    public static dispatchYield(param0: CoroutineContext, param1: Runnable): void;
}
