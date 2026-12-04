import Continuation from '../../../../kotlin/coroutines/Continuation';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Function2 from '../../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class UndispatchedContextCollector<T> implements FlowCollector {
    public static class: Class<UndispatchedContextCollector<any>>;
    public constructor(param0: FlowCollector<any>, param1: CoroutineContext);
    public emit(param0: Object, param1: Continuation<any>): Object | undefined;
}
