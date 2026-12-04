import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import AbstractChannel from '../../../kotlinx/coroutines/channels/AbstractChannel';
export default class RendezvousChannel<E> extends AbstractChannel {
    public static class: Class<RendezvousChannel<any>>;
    public constructor(param0: Function1<any> | undefined);
    protected isBufferEmpty(): boolean;
    protected isBufferAlwaysFull(): boolean;
    protected isBufferFull(): boolean;
    protected isBufferAlwaysEmpty(): boolean;
}
