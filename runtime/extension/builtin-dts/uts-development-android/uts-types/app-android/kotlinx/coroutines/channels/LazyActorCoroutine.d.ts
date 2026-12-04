import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import Channel from '../../../kotlinx/coroutines/channels/Channel';
import SelectInstance from '../../../kotlinx/coroutines/selects/SelectInstance';
import ActorCoroutine from '../../../kotlinx/coroutines/channels/ActorCoroutine';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class LazyActorCoroutine<E> extends ActorCoroutine implements SelectClause2 {
    public static class: Class<LazyActorCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Channel<any>, param2: Function2<any>);
    public trySend-JP2dKIU(param0: Object): Object;
    protected onStart(): void;
    public offer(param0: Object): boolean;
    public registerSelectClause2<R>(param0: SelectInstance<any>, param1: Object, param2: Function2<any>): void;
    public close(param0: Throwable | undefined): boolean;
    public send(param0: Object, param1: Continuation<any>): Object | undefined;
    public getOnSend(): SelectClause2<any, any>;
}
