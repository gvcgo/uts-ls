import Throwable from '../../java/lang/Throwable';
import Future from '../../java/util/concurrent/Future';
import CancelHandler from '../../kotlinx/coroutines/CancelHandler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CancelFutureOnCancel extends CancelHandler {
    public static class: Class<CancelFutureOnCancel>;
    public constructor(param0: Future<any>);
    public toString(): string;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
