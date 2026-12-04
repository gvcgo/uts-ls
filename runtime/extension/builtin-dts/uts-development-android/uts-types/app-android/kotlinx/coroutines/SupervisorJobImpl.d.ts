import Throwable from '../../java/lang/Throwable';
import Job from '../../kotlinx/coroutines/Job';
import JobImpl from '../../kotlinx/coroutines/JobImpl';
import Class from '../../java/lang/Class';
export default class SupervisorJobImpl extends JobImpl {
    public static class: Class<SupervisorJobImpl>;
    public constructor(param0: Job | undefined);
    public childCancelled(param0: Throwable): boolean;
}
