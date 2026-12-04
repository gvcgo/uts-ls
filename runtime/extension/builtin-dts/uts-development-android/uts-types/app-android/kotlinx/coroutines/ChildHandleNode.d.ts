import Throwable from '../../java/lang/Throwable';
import JobCancellingNode from '../../kotlinx/coroutines/JobCancellingNode';
import ChildJob from '../../kotlinx/coroutines/ChildJob';
import Job from '../../kotlinx/coroutines/Job';
import ChildHandle from '../../kotlinx/coroutines/ChildHandle';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ChildHandleNode extends JobCancellingNode implements ChildHandle {
    public static class: Class<ChildHandleNode>;
    public childJob: ChildJob;
    public constructor(param0: ChildJob);
    public getParent(): Job;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
    public childCancelled(param0: Throwable): boolean;
}
