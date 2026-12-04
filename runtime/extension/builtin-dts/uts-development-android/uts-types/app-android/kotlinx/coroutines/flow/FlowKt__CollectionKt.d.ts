import Flow from '../../../kotlinx/coroutines/flow/Flow';
import Continuation from '../../../kotlin/coroutines/Continuation';
import List from '../../../java/util/List';
import Collection from '../../../java/util/Collection';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class FlowKt__CollectionKt {
    public static class: Class<FlowKt__CollectionKt>;
    public static toCollection<T, C>(param0: Flow<any>, param1: Collection<any>, param2: Continuation<any>): Object | undefined;
    public static toSet<T>(param0: Flow<any>, param1: Set<any>, param2: Continuation<any>): Object | undefined;
    public static toList<T>(param0: Flow<any>, param1: List<any>, param2: Continuation<any>): Object | undefined;
}
