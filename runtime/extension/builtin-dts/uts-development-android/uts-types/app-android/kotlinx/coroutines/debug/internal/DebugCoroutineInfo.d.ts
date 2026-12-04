import List from '../../../../java/util/List';
import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import Thread from '../../../../java/lang/Thread';
import DebugCoroutineInfoImpl from '../../../../kotlinx/coroutines/debug/internal/DebugCoroutineInfoImpl';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class DebugCoroutineInfo {
    public static class: Class<DebugCoroutineInfo>;
    public constructor(param0: DebugCoroutineInfoImpl, param1: CoroutineContext);
    public getState(): string;
    public getLastObservedThread(): Thread | undefined;
    public getCreationStackBottom(): CoroutineStackFrame | undefined;
    public getSequenceNumber(): number;
    public lastObservedStackTrace(): List<any>;
    public getCreationStackTrace(): List<any>;
    public getContext(): CoroutineContext;
    public getLastObservedFrame(): CoroutineStackFrame | undefined;
}
