import Throwable from '../../java/lang/Throwable';
import CancelHandler from '../../kotlinx/coroutines/CancelHandler';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InvokeOnCancel extends CancelHandler {
    public static class: Class<InvokeOnCancel>;
    public constructor(param0: Function1<any>);
    public toString(): string;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
