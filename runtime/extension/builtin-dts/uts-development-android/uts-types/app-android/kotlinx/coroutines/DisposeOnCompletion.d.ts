import Throwable from '../../java/lang/Throwable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DisposeOnCompletion extends JobNode {
    public static class: Class<DisposeOnCompletion>;
    public constructor(param0: DisposableHandle);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
