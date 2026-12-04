import Throwable from '../../java/lang/Throwable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import CancelHandler from '../../kotlinx/coroutines/CancelHandler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DisposeOnCancel extends CancelHandler {
    public static class: Class<DisposeOnCancel>;
    public constructor(param0: DisposableHandle);
    public toString(): string;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
