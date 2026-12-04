import Throwable from '../../java/lang/Throwable';
import Future from '../../java/util/concurrent/Future';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CancelFutureOnCompletion extends JobNode {
    public static class: Class<CancelFutureOnCompletion>;
    public constructor(param0: Future<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
