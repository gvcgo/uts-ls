import Throwable from '../../java/lang/Throwable';
import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../java/lang/Class';
export default class CompletedExceptionally {
    public static class: Class<CompletedExceptionally>;
    public cause: Throwable;
    public constructor(param0: Throwable, param1: boolean);
    public constructor(param0: Throwable, param1: boolean, param2: number, param3: DefaultConstructorMarker);
    public toString(): string;
    public getHandled(): boolean;
    public makeHandled(): boolean;
}
