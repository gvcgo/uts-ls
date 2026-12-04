import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ResumeOnCompletion extends JobNode {
    public static class: Class<ResumeOnCompletion>;
    public constructor(param0: Continuation<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
