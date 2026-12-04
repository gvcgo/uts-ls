import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AbstractSharedFlowSlot<F> {
    public static class: Class<AbstractSharedFlowSlot<any>>;
    public constructor();
    public freeLocked(param0: Object): Continuation<any>[];
    public allocateLocked(param0: Object): boolean;
}
