import Continuation from '../../../kotlin/coroutines/Continuation';
import DefaultImpls from '../../../kotlinx/coroutines/channels/ChannelIterator/DefaultImpls';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface ChannelIterator<E> {
    static DefaultImpls: typeof DefaultImpls;
    next(): Object;
    next(param0: Continuation<any>): Object;
    hasNext(param0: Continuation<any>): Object | undefined;
}
