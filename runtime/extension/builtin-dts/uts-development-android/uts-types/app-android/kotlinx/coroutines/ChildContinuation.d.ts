import Throwable from '../../java/lang/Throwable';
import JobCancellingNode from '../../kotlinx/coroutines/JobCancellingNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CancellableContinuationImpl from '../../kotlinx/coroutines/CancellableContinuationImpl';
export default class ChildContinuation extends JobCancellingNode {
    public static class: Class<ChildContinuation>;
    public child: CancellableContinuationImpl<any>;
    public constructor(param0: CancellableContinuationImpl<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
