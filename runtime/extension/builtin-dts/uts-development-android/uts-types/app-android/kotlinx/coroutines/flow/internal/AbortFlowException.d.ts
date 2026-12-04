import Throwable from '../../../../java/lang/Throwable';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import CancellationException from '../../../../java/util/concurrent/CancellationException';
import Class from '../../../../java/lang/Class';
export default class AbortFlowException extends CancellationException {
    public static class: Class<AbortFlowException>;
    public constructor(param0: FlowCollector<any>);
    public getOwner(): FlowCollector<any>;
    public fillInStackTrace(): Throwable;
}
