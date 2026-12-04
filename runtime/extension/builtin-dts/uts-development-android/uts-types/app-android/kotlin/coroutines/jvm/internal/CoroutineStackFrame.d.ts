import StackTraceElement from '../../../../java/lang/StackTraceElement';
import Class from '../../../../java/lang/Class';
export default interface CoroutineStackFrame {
    getStackTraceElement(): StackTraceElement | undefined;
    getCallerFrame(): CoroutineStackFrame | undefined;
}
