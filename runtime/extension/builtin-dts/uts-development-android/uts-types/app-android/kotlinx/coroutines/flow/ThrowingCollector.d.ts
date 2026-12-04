import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ThrowingCollector implements FlowCollector {
    public static class: Class<ThrowingCollector>;
    public e: Throwable;
    public constructor(param0: Throwable);
    public emit(param0: Object | undefined, param1: Continuation<any>): Object | undefined;
}
