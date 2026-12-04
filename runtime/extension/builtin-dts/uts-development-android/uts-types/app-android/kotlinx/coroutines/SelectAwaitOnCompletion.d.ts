import Throwable from '../../java/lang/Throwable';
import SelectInstance from '../../kotlinx/coroutines/selects/SelectInstance';
import JobNode from '../../kotlinx/coroutines/JobNode';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
export default class SelectAwaitOnCompletion<T, R> extends JobNode {
    public static class: Class<SelectAwaitOnCompletion<any, any>>;
    public constructor(param0: SelectInstance<any>, param1: Function2<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
