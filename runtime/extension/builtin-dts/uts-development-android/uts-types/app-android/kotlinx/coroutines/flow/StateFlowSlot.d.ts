import StateFlowImpl from '../../../kotlinx/coroutines/flow/StateFlowImpl';
import Continuation from '../../../kotlin/coroutines/Continuation';
import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import AbstractSharedFlowSlot from '../../../kotlinx/coroutines/flow/internal/AbstractSharedFlowSlot';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class StateFlowSlot extends AbstractSharedFlowSlot {
    public static class: Class<StateFlowSlot>;
    public _state: Object;
    public static _state$FU: AtomicReferenceFieldUpdater<any, any>;
    public constructor();
    public makePending(): void;
    public freeLocked(param0: Object): Continuation<any>[];
    public awaitPending(param0: Continuation<any>): Object | undefined;
    public allocateLocked(param0: Object): boolean;
    public allocateLocked(param0: StateFlowImpl<any>): boolean;
    public freeLocked(param0: StateFlowImpl<any>): Continuation<any>[];
    public takePending(): boolean;
}
