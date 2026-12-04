import Continuation from '../../../../kotlin/coroutines/Continuation';
import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import Object from '../../../../java/lang/Object';
import StackTraceElement from '../../../../java/lang/StackTraceElement';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class BaseContinuationImpl implements Continuation, CoroutineStackFrame, Serializable {
    public static class: Class<BaseContinuationImpl>;
    public constructor(param0: Continuation<any> | undefined);
    public create(param0: Object | undefined, param1: Continuation<any>): Continuation<any>;
    public getStackTraceElement(): StackTraceElement | undefined;
    public getCompletion(): Continuation<any> | undefined;
    public toString(): string;
    protected invokeSuspend(param0: Object): Object | undefined;
    public create(param0: Continuation<any>): Continuation<any>;
    public resumeWith(param0: Object): void;
    public getCallerFrame(): CoroutineStackFrame | undefined;
    protected releaseIntercepted(): void;
}
