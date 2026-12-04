export var RUNNING: java.lang.String
export var CREATED: java.lang.String
export var SUSPENDED: java.lang.String
export function probeCoroutineCreated<T>(param0: Continuation<any>): Continuation<any>;
export function probeCoroutineSuspended(param0: Continuation<any>): void;
export function probeCoroutineResumed(param0: Continuation<any>): void;
import DebuggerInfo from './DebuggerInfo';
export { DebuggerInfo };
import AgentInstallationType from './AgentInstallationType';
export { AgentInstallationType };
import DebugCoroutineInfoImpl from './DebugCoroutineInfoImpl';
export { DebugCoroutineInfoImpl };
import DebugCoroutineInfo from './DebugCoroutineInfo';
export { DebugCoroutineInfo };
import StackTraceFrame from './StackTraceFrame';
export { StackTraceFrame };
import ConcurrentWeakMap from './ConcurrentWeakMap';
export { ConcurrentWeakMap };
export var MARKED_TRUE: kotlinx.coroutines.debug.internal.Marked
export var MARKED_NULL: kotlinx.coroutines.debug.internal.Marked
export var MAGIC: int
export var REHASH: kotlinx.coroutines.internal.Symbol
export var MIN_CAPACITY: int
export function mark(param0: Object): Marked;
export function noImpl(): Void;
import Marked from './Marked';
export { Marked };
import DebugProbesImpl from './DebugProbesImpl';
export { DebugProbesImpl };
import HashedWeakRef from './HashedWeakRef';
export { HashedWeakRef };
