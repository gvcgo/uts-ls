import Throwable from '../../java/lang/Throwable';
import CancellationException from '../../java/util/concurrent/CancellationException';
import Job from '../../kotlinx/coroutines/Job';
import Class from '../../java/lang/Class';
import CopyableThrowable from '../../kotlinx/coroutines/CopyableThrowable';
export default class TimeoutCancellationException extends CancellationException implements CopyableThrowable {
    public static class: Class<TimeoutCancellationException>;
    public coroutine: Job;
    public constructor(param0: string, param1: Job | undefined);
    public constructor(param0: string);
    public createCopy(): TimeoutCancellationException | undefined;
    public createCopy(): Throwable;
}
