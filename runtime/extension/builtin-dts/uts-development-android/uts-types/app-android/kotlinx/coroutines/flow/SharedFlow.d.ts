import Flow from '../../../kotlinx/coroutines/flow/Flow';
import List from '../../../java/util/List';
import Continuation from '../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface SharedFlow<T> extends Flow {
    getReplayCache(): List<any>;
    collect(param0: FlowCollector<any>, param1: Continuation<any>): Object | undefined;
}
