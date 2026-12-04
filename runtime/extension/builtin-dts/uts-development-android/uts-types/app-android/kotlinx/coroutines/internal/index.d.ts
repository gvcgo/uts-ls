import ConcurrentLinkedListNode from './ConcurrentLinkedListNode';
export { ConcurrentLinkedListNode };
import CtorCache from './CtorCache';
export { CtorCache };
import ThreadSafeHeap from './ThreadSafeHeap';
export { ThreadSafeHeap };
import LockFreeLinkedListNode from './LockFreeLinkedListNode';
export { LockFreeLinkedListNode };
import SystemPropsKt from './SystemPropsKt';
export { SystemPropsKt };
import Removed from './Removed';
export { Removed };
import FastServiceLoader from './FastServiceLoader';
export { FastServiceLoader };
import ClassValueCtorCache from './ClassValueCtorCache';
export { ClassValueCtorCache };
export var NO_DECISION: java.lang.Object
export var RETRY_ATOMIC: java.lang.Object
import LockFreeLinkedList_commonKt from './LockFreeLinkedList_commonKt';
export { LockFreeLinkedList_commonKt };
import ArrayQueue from './ArrayQueue';
export { ArrayQueue };
import AtomicOp from './AtomicOp';
export { AtomicOp };
export var throwableFields: int
export var ctorCache: kotlinx.coroutines.internal.CtorCache
export function createConstructor<E>(param0: Class<any>): Function1<any>;
export function createSafeConstructor(param0: Constructor<any>): Function1<any>;
export function fieldsCount(param0: Class<any>, param1: number): number;
export function safeCtor(param0: Function1<any>): Function1<any>;
export function tryCopyException<E>(param0: Throwable): Throwable;
export function fieldsCountOrDefault(param0: Class<any>, param1: number): number;
export function checkParallelism(param0: number): void;
import DispatchedContinuation from './DispatchedContinuation';
export { DispatchedContinuation };
import ThreadSafeHeapNode from './ThreadSafeHeapNode';
export { ThreadSafeHeapNode };
import LockFreeTaskQueue from './LockFreeTaskQueue';
export { LockFreeTaskQueue };
import ContextScope from './ContextScope';
export { ContextScope };
import SegmentOrClosed from './SegmentOrClosed';
export { SegmentOrClosed };
export function callUndeliveredElement<E>(param0: Function1<any>, param1: Object, param2: CoroutineContext): void;
export function callUndeliveredElementCatchingException<E>(param0: Function1<any>, param1: Object, param2: UndeliveredElementException): UndeliveredElementException;
export function bindCancellationFun<E>(param0: Function1<any>, param1: Object, param2: CoroutineContext): Function1<any>;
import MainDispatcherLoader from './MainDispatcherLoader';
export { MainDispatcherLoader };
export var ANDROID_DETECTED: boolean
export function getANDROID_DETECTED(): boolean;
import ThreadLocalElement from './ThreadLocalElement';
export { ThreadLocalElement };
export var FAST_SERVICE_LOADER_PROPERTY_NAME: java.lang.String
export var SUPPORT_MISSING: boolean
export function isMissing(param0: MainCoroutineDispatcher): boolean;
export function tryCreateDispatcher(param0: MainDispatcherFactory, param1: List<any>): MainCoroutineDispatcher;
export function throwMissingMainDispatcherException(): Void;
export function createMissingDispatcher(param0: Throwable, param1: string): MissingMainCoroutineDispatcher;
import ThreadLocalKey from './ThreadLocalKey';
export { ThreadLocalKey };
import SystemPropsKt__SystemProps_commonKt from './SystemPropsKt__SystemProps_commonKt';
export { SystemPropsKt__SystemProps_commonKt };
export function synchronized<T>(param0: Object, param1: Function0<any>): Object;
import LockFreeLinkedListHead from './LockFreeLinkedListHead';
export { LockFreeLinkedListHead };
import LimitedDispatcher from './LimitedDispatcher';
export { LimitedDispatcher };
import ScopeCoroutine from './ScopeCoroutine';
export { ScopeCoroutine };
import MissingMainCoroutineDispatcherFactory from './MissingMainCoroutineDispatcherFactory';
export { MissingMainCoroutineDispatcherFactory };
import MissingMainCoroutineDispatcher from './MissingMainCoroutineDispatcher';
export { MissingMainCoroutineDispatcher };
import Symbol from './Symbol';
export { Symbol };
import OpDescriptor from './OpDescriptor';
export { OpDescriptor };
export var REMOVE_FUTURE_ON_CANCEL: java.lang.reflect.Method
export function subscriberList<E>(): List<any>;
export function identitySet<E>(param0: number): Set<any>;
export function withLock<T>(param0: ReentrantLock, param1: Function0<any>): Object;
export function removeFutureOnCancel(param0: Executor): boolean;
import MainDispatcherFactory from './MainDispatcherFactory';
export { MainDispatcherFactory };
import Segment from './Segment';
export { Segment };
export var SUCCESS: int
export var CONDITION_FALSE: java.lang.Object
export var LIST_EMPTY: java.lang.Object
export var FAILURE: int
export var UNDECIDED: int
export function getCONDITION_FALSE(): Object;
export function unwrap(param0: Object): LockFreeLinkedListNode;
export function getLIST_EMPTY(): Object;
import SystemPropsKt__SystemPropsKt from './SystemPropsKt__SystemPropsKt';
export { SystemPropsKt__SystemPropsKt };
import LockFreeTaskQueueCore from './LockFreeTaskQueueCore';
export { LockFreeTaskQueueCore };
export function probeCoroutineCreated<T>(param0: Continuation<any>): Continuation<any>;
import ResizableAtomicArray from './ResizableAtomicArray';
export { ResizableAtomicArray };
import WeakMapCtorCache from './WeakMapCtorCache';
export { WeakMapCtorCache };
import InlineList from './InlineList';
export { InlineList };
import Concurrent_commonKt from './Concurrent_commonKt';
export { Concurrent_commonKt };
import ThreadState from './ThreadState';
export { ThreadState };
import AtomicDesc from './AtomicDesc';
export { AtomicDesc };
import LocalAtomics_commonKt from './LocalAtomics_commonKt';
export { LocalAtomics_commonKt };
export var REUSABLE_CLAIMED: kotlinx.coroutines.internal.Symbol
export var UNDEFINED: kotlinx.coroutines.internal.Symbol
export function resumeCancellableWith<T>(param0: Continuation<any>, param1: Object, param2: Function1<any>): void;
export function yieldUndispatched(param0: DispatchedContinuation<any>): boolean;
export function executeUnconfined(param0: DispatchedContinuation<any>, param1: Object, param2: number, param3: boolean, param4: Function0<any>): boolean;
export var baseContinuationImplClass: java.lang.String
export var baseContinuationImplClassName: java.lang.String
export var stackTraceRecoveryClassName: java.lang.String
export var stackTraceRecoveryClass: java.lang.String
export function causeAndStacktrace<E>(param0: Throwable): Pair<any, any>;
export function mergeRecoveredTraces(param0: StackTraceElement[], param1: ArrayDeque<any>): void;
export function tryCopyAndVerify<E>(param0: Throwable): Throwable;
export function recoverStackTrace<E>(param0: Throwable): Throwable;
export function unwrapImpl<E>(param0: Throwable): Throwable;
export function elementWiseEquals(param0: StackTraceElement, param1: StackTraceElement): boolean;
export function initCause(param0: Throwable, param1: Throwable): void;
export function recoverFromStackFrame<E>(param0: Throwable, param1: CoroutineStackFrame): Throwable;
export function createFinalException<E>(param0: Throwable, param1: Throwable, param2: ArrayDeque<any>): Throwable;
export function sanitizeStackTrace<E>(param0: Throwable): Throwable;
export function unwrap<E>(param0: Throwable): Throwable;
export function frameIndex(param0: StackTraceElement[], param1: string): number;
export function recoverStackTrace<E>(param0: Throwable, param1: Continuation<any>): Throwable;
export function isArtificial(param0: StackTraceElement): boolean;
export function recoverAndThrow(param0: Throwable, param1: Continuation<any>): Object;
export function createStackTrace(param0: CoroutineStackFrame): ArrayDeque<any>;
export function artificialFrame(param0: string): StackTraceElement;
export var findOne: kotlin.jvm.functions.Function2
export var updateState: kotlin.jvm.functions.Function2
export var countAll: kotlin.jvm.functions.Function2
export var NO_THREAD_ELEMENTS: kotlinx.coroutines.internal.Symbol
export function threadContextElements(param0: CoroutineContext): Object;
export function restoreThreadContext(param0: CoroutineContext, param1: Object): void;
export function updateThreadContext(param0: CoroutineContext, param1: Object): Object;
export var POINTERS_SHIFT: int
export var CLOSED: kotlinx.coroutines.internal.Symbol
export function findSegmentInternal<S>(param0: Segment<any>, param1: number, param2: Function2<any>): Object;
export function close<N>(param0: ConcurrentLinkedListNode<any>): ConcurrentLinkedListNode<any>;
import UndeliveredElementException from './UndeliveredElementException';
export { UndeliveredElementException };
