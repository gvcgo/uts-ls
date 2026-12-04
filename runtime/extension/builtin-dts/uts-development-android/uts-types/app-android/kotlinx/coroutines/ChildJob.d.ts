import DefaultImpls from '../../kotlinx/coroutines/ChildJob/DefaultImpls';
import Job from '../../kotlinx/coroutines/Job';
import Class from '../../java/lang/Class';
import ParentJob from '../../kotlinx/coroutines/ParentJob';
export default interface ChildJob extends Job {
    static DefaultImpls: typeof DefaultImpls;
    parentCancelled(param0: ParentJob): void;
}
