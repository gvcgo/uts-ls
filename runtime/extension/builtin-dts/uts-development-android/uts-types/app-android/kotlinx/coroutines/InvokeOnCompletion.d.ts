import Throwable from '../../java/lang/Throwable';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InvokeOnCompletion extends JobNode {
    public static class: Class<InvokeOnCompletion>;
    public constructor(param0: Function1<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
