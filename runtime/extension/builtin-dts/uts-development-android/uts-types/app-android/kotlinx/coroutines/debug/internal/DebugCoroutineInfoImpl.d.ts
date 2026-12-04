import Continuation from '../../../../kotlin/coroutines/Continuation';
import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import StackTraceFrame from '../../../../kotlinx/coroutines/debug/internal/StackTraceFrame';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import List from '../../../../java/util/List';
import Thread from '../../../../java/lang/Thread';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import WeakReference from '../../../../java/lang/ref/WeakReference';
import SequenceScope from '../../../../kotlin/sequences/SequenceScope';
export default class DebugCoroutineInfoImpl {
    public static class: Class<DebugCoroutineInfoImpl>;
    public sequenceNumber: number;
    public lastObservedThread: Thread;
    public constructor(param0: CoroutineContext | undefined, param1: StackTraceFrame | undefined, param2: number);
    public toString(): string;
    public getCreationStackBottom(): StackTraceFrame | undefined;
    public getState(): string;
    public lastObservedStackTrace(): List<any>;
    public getCreationStackTrace(): List<any>;
    public getContext(): CoroutineContext | undefined;
}
