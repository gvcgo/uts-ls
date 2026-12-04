import CancellableContinuation from '../../../kotlinx/coroutines/CancellableContinuation';
import SendElement from '../../../kotlinx/coroutines/channels/SendElement';
import Object from '../../../java/lang/Object';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
export default class SendElementWithUndeliveredHandler<E> extends SendElement {
    public static class: Class<SendElementWithUndeliveredHandler<any>>;
    public onUndeliveredElement: Function1<any>;
    public constructor(param0: Object, param1: CancellableContinuation<any>, param2: Function1<any>);
    public undeliveredElement(): void;
    public remove(): boolean;
}
