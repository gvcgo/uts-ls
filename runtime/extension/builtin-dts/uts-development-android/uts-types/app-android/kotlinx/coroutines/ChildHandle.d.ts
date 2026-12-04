import Throwable from '../../java/lang/Throwable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Job from '../../kotlinx/coroutines/Job';
import DefaultImpls from '../../kotlinx/coroutines/ChildHandle/DefaultImpls';
import Class from '../../java/lang/Class';
export default interface ChildHandle extends DisposableHandle {
    static DefaultImpls: typeof DefaultImpls;
    getParent(): Job | undefined;
    childCancelled(param0: Throwable): boolean;
}
