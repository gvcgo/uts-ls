export var EMPTY_UNLOCKED: kotlinx.coroutines.sync.Empty
export var UNLOCKED: kotlinx.coroutines.internal.Symbol
export var LOCK_FAIL: kotlinx.coroutines.internal.Symbol
export var LOCKED: kotlinx.coroutines.internal.Symbol
export var UNLOCK_FAIL: kotlinx.coroutines.internal.Symbol
export var EMPTY_LOCKED: kotlinx.coroutines.sync.Empty
export function Mutex(param0: boolean): Mutex;
export function withLock<T>(param0: Mutex, param1: Object, param2: Function0<any>, param3: Continuation<any>): Object;
import Empty from './Empty';
export { Empty };
export var TAKEN: kotlinx.coroutines.internal.Symbol
export var BROKEN: kotlinx.coroutines.internal.Symbol
export var SEGMENT_SIZE: int
export var CANCELLED: kotlinx.coroutines.internal.Symbol
export var PERMIT: kotlinx.coroutines.internal.Symbol
export var MAX_SPIN_CYCLES: int
export function createSegment(param0: number, param1: SemaphoreSegment): SemaphoreSegment;
export function Semaphore(param0: number, param1: number): Semaphore;
export function withPermit<T>(param0: Semaphore, param1: Function0<any>, param2: Continuation<any>): Object;
import MutexImpl from './MutexImpl';
export { MutexImpl };
import SemaphoreSegment from './SemaphoreSegment';
export { SemaphoreSegment };
import SemaphoreImpl from './SemaphoreImpl';
export { SemaphoreImpl };
import Mutex from './Mutex';
export { Mutex };
import Semaphore from './Semaphore';
export { Semaphore };
import CancelSemaphoreAcquisitionHandler from './CancelSemaphoreAcquisitionHandler';
export { CancelSemaphoreAcquisitionHandler };
