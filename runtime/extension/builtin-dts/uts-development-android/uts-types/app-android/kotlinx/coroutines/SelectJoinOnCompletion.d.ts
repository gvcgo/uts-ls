import Throwable from '../../java/lang/Throwable';
import SelectInstance from '../../kotlinx/coroutines/selects/SelectInstance';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class SelectJoinOnCompletion<R> extends JobNode {
    public static class: Class<SelectJoinOnCompletion<any>>;
    public constructor(param0: SelectInstance<any>, param1: Function1<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
