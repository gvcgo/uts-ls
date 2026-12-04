import Throwable from '../../java/lang/Throwable';
import Job from '../../kotlinx/coroutines/Job';
import JobSupport from '../../kotlinx/coroutines/JobSupport';
import CompletableJob from '../../kotlinx/coroutines/CompletableJob';
import Class from '../../java/lang/Class';
export default class JobImpl extends JobSupport implements CompletableJob {
    public static class: Class<JobImpl>;
    public constructor(param0: Job | undefined);
    public complete(): boolean;
    public completeExceptionally(param0: Throwable): boolean;
}
