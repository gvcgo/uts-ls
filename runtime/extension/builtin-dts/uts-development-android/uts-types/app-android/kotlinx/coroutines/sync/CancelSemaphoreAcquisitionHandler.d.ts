import Throwable from '../../../java/lang/Throwable';
import CancelHandler from '../../../kotlinx/coroutines/CancelHandler';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SemaphoreSegment from '../../../kotlinx/coroutines/sync/SemaphoreSegment';
export default class CancelSemaphoreAcquisitionHandler extends CancelHandler {
    public static class: Class<CancelSemaphoreAcquisitionHandler>;
    public constructor(param0: SemaphoreSegment, param1: number);
    public toString(): string;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
