import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import AbortFlowException from '../../../../kotlinx/coroutines/flow/internal/AbortFlowException';
import Class from '../../../../java/lang/Class';
export default class FlowExceptions_commonKt {
    public static class: Class<FlowExceptions_commonKt>;
    public static checkIndexOverflow(param0: number): number;
    public static checkOwnership(param0: AbortFlowException, param1: FlowCollector<any>): void;
}
