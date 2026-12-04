import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Integer from '../../../../java/lang/Integer';
import StateFlow from '../../../../kotlinx/coroutines/flow/StateFlow';
import SharedFlowImpl from '../../../../kotlinx/coroutines/flow/SharedFlowImpl';
export default class SubscriptionCountStateFlow extends SharedFlowImpl implements StateFlow {
    public static class: Class<SubscriptionCountStateFlow>;
    public constructor(param0: number);
    public getValue(): Object;
    public getValue(): Integer;
    public increment(param0: number): boolean;
}
