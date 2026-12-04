import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class EmptyFlow implements Flow {
    public static class: Class<EmptyFlow>;
    public static INSTANCE: EmptyFlow;
    public static collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}
