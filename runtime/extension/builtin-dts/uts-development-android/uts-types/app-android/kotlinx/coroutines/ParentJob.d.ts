import CancellationException from '../../java/util/concurrent/CancellationException';
import DefaultImpls from '../../kotlinx/coroutines/ParentJob/DefaultImpls';
import Job from '../../kotlinx/coroutines/Job';
import Class from '../../java/lang/Class';
export default interface ParentJob extends Job {
    static DefaultImpls: typeof DefaultImpls;
    getChildJobCancellationCause(): CancellationException;
}
