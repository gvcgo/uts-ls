import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import StackTraceElement from '../../../../java/lang/StackTraceElement';
import Class from '../../../../java/lang/Class';
export default class StackTraceFrame implements CoroutineStackFrame {
    public static class: Class<StackTraceFrame>;
    public constructor(param0: CoroutineStackFrame | undefined, param1: StackTraceElement);
    public getStackTraceElement(): StackTraceElement;
    public getCallerFrame(): CoroutineStackFrame | undefined;
}
