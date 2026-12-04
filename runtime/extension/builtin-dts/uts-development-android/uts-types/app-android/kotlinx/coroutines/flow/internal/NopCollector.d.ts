import Continuation from '../../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class NopCollector implements FlowCollector {
    public static class: Class<NopCollector>;
    public static INSTANCE: NopCollector;
    public static emit(param0: Object | undefined, param1: Continuation<any>): Object | undefined;
}
