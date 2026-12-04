import Throwable from '../../java/lang/Throwable';
import DefaultImpls from '../../kotlinx/coroutines/CompletableJob/DefaultImpls';
import Job from '../../kotlinx/coroutines/Job';
import Class from '../../java/lang/Class';
export default interface CompletableJob extends Job {
    static DefaultImpls: typeof DefaultImpls;
    complete(): boolean;
    completeExceptionally(param0: Throwable): boolean;
}
