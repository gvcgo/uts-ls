import Continuation from '../../../kotlin/coroutines/Continuation';
import AbstractSharedFlowSlot from '../../../kotlinx/coroutines/flow/internal/AbstractSharedFlowSlot';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SharedFlowImpl from '../../../kotlinx/coroutines/flow/SharedFlowImpl';
export default class SharedFlowSlot extends AbstractSharedFlowSlot {
    public static class: Class<SharedFlowSlot>;
    public cont: Continuation<any>;
    public index: number;
    public constructor();
    public freeLocked(param0: Object): Continuation<any>[];
    public allocateLocked(param0: Object): boolean;
    public allocateLocked(param0: SharedFlowImpl<any>): boolean;
    public freeLocked(param0: SharedFlowImpl<any>): Continuation<any>[];
}
