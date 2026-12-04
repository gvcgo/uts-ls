import AbstractSharedFlowSlot from '../../../../kotlinx/coroutines/flow/internal/AbstractSharedFlowSlot';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import SubscriptionCountStateFlow from '../../../../kotlinx/coroutines/flow/internal/SubscriptionCountStateFlow';
import StateFlow from '../../../../kotlinx/coroutines/flow/StateFlow';
export default class AbstractSharedFlow<S> {
    public static class: Class<AbstractSharedFlow<any>>;
    public constructor();
    protected getSlots(): AbstractSharedFlowSlot<any>[] | undefined;
    protected freeSlot(param0: AbstractSharedFlowSlot<any>): void;
    protected forEachSlotLocked(param0: Function1<any>): void;
    protected getNCollectors(): number;
    protected allocateSlot(): AbstractSharedFlowSlot<any>;
    public getSubscriptionCount(): StateFlow<any>;
    protected createSlotArray(param0: number): AbstractSharedFlowSlot<any>[];
    protected createSlot(): AbstractSharedFlowSlot<any>;
}
