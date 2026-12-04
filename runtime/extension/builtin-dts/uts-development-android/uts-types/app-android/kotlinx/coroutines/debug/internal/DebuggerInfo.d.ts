import List from '../../../../java/util/List';
import Long from '../../../../java/lang/Long';
import DebugCoroutineInfoImpl from '../../../../kotlinx/coroutines/debug/internal/DebugCoroutineInfoImpl';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
import Serializable from '../../../../java/io/Serializable';
export default class DebuggerInfo implements Serializable {
    public static class: Class<DebuggerInfo>;
    public constructor(param0: DebugCoroutineInfoImpl, param1: CoroutineContext);
    public getLastObservedThreadState(): string;
    public getName(): string;
    public getDispatcher(): string;
    public getState(): string;
    public getCoroutineId(): Long | undefined;
    public getLastObservedThreadName(): string;
    public getSequenceNumber(): number;
    public getLastObservedStackTrace(): List<any>;
}
