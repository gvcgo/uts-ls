import Throwable from '../../java/lang/Throwable';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CancellableContinuationImpl from '../../kotlinx/coroutines/CancellableContinuationImpl';
export default class ResumeAwaitOnCompletion<T> extends JobNode {
    public static class: Class<ResumeAwaitOnCompletion<any>>;
    public constructor(param0: CancellableContinuationImpl<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
