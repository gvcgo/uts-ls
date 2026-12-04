import Throwable from '../../java/lang/Throwable';
import Function1 from '../../kotlin/jvm/functions/Function1';
import CancellableContinuationImpl from '../../kotlinx/coroutines/CancellableContinuationImpl';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import CancelHandler from '../../kotlinx/coroutines/CancelHandler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CompletedContinuation {
    public static class: Class<CompletedContinuation>;
    public result: Object;
    public idempotentResume: Object;
    public cancelHandler: CancelHandler;
    public onCancellation: Function1<any>;
    public cancelCause: Throwable;
    public constructor(param0: Object | undefined, param1: CancelHandler | undefined, param2: Function1<any> | undefined, param3: Object | undefined, param4: Throwable | undefined);
    public constructor(param0: Object, param1: CancelHandler, param2: Function1<any>, param3: Object, param4: Throwable, param5: number, param6: DefaultConstructorMarker);
    public invokeHandlers(param0: CancellableContinuationImpl<any>, param1: Throwable): void;
    public toString(): string;
    public component2(): CancelHandler | undefined;
    public equals(param0: Object | undefined): boolean;
    public component1(): Object | undefined;
    public copy(param0: Object | undefined, param1: CancelHandler | undefined, param2: Function1<any> | undefined, param3: Object | undefined, param4: Throwable | undefined): CompletedContinuation;
    public component3(): Function1<any> | undefined;
    public getCancelled(): boolean;
    public component5(): Throwable | undefined;
    public component4(): Object | undefined;
    public hashCode(): number;
}
