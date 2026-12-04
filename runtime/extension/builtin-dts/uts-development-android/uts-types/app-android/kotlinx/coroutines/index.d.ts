import CoroutineId from './CoroutineId';
export { CoroutineId };
export function withTimeout-KLykuaI<T>(param0: number, param1: Function2<any>, param2: Continuation<any>): Object;
export function setupTimeout<U, T>(param0: TimeoutCoroutine<any, any>, param1: Function2<any>): Object;
export function withTimeout<T>(param0: number, param1: Function2<any>, param2: Continuation<any>): Object;
export function withTimeoutOrNull-KLykuaI<T>(param0: number, param1: Function2<any>, param2: Continuation<any>): Object;
export function withTimeoutOrNull<T>(param0: number, param1: Function2<any>, param2: Continuation<any>): Object;
export function TimeoutCancellationException(param0: number, param1: Job): TimeoutCancellationException;
import ObsoleteCoroutinesApi from './ObsoleteCoroutinesApi';
export { ObsoleteCoroutinesApi };
export var handlers: java.util.List
export function handleCoroutineExceptionImpl(param0: CoroutineContext, param1: Throwable): void;
export function handlerException(param0: Throwable, param1: Throwable): Throwable;
export function CoroutineExceptionHandler(param0: Function2<any>): CoroutineExceptionHandler;
export function handleCoroutineException(param0: CoroutineContext, param1: Throwable): void;
export var DefaultDelay: kotlinx.coroutines.Delay
export var defaultMainDelayOptIn: boolean
export function initializeDefaultDelay(): Delay;
export function getDefaultDelay(): Delay;
import JobCancellationException from './JobCancellationException';
export { JobCancellationException };
import selects from './selects';
export { selects };
import JobCancellingNode from './JobCancellingNode';
export { JobCancellingNode };
export function getOrCreateCancellableContinuation<T>(param0: Continuation<any>): CancellableContinuationImpl<any>;
export function disposeOnCancellation(param0: CancellableContinuation<any>, param1: DisposableHandle): void;
export function removeOnCancellation(param0: CancellableContinuation<any>, param1: LockFreeLinkedListNode): void;
export function suspendCancellableCoroutineReusable<T>(param0: Function1<any>, param1: Continuation<any>): Object;
export function suspendCancellableCoroutine<T>(param0: Function1<any>, param1: Continuation<any>): Object;
import DisposeOnCancel from './DisposeOnCancel';
export { DisposeOnCancel };
import flow from './flow';
export { flow };
import DelicateCoroutinesApi from './DelicateCoroutinesApi';
export { DelicateCoroutinesApi };
export function Runnable(param0: Function0<any>): Runnable;
import JobImpl from './JobImpl';
export { JobImpl };
import CoroutineDispatcher from './CoroutineDispatcher';
export { CoroutineDispatcher };
import StandaloneCoroutine from './StandaloneCoroutine';
export { StandaloneCoroutine };
import NodeList from './NodeList';
export { NodeList };
import DispatchedTask from './DispatchedTask';
export { DispatchedTask };
import CompletionHandlerBase from './CompletionHandlerBase';
export { CompletionHandlerBase };
import EventLoopImplBase from './EventLoopImplBase';
export { EventLoopImplBase };
export function joinAll(param0: Collection<any>, param1: Continuation<any>): Object;
export function joinAll(param0: Job[], param1: Continuation<any>): Object;
export function awaitAll<T>(param0: Deferred<any>[], param1: Continuation<any>): Object;
export function awaitAll<T>(param0: Collection<any>, param1: Continuation<any>): Object;
import CancelFutureOnCompletion from './CancelFutureOnCompletion';
export { CancelFutureOnCompletion };
import AbstractCoroutine from './AbstractCoroutine';
export { AbstractCoroutine };
import MainCoroutineDispatcher from './MainCoroutineDispatcher';
export { MainCoroutineDispatcher };
import AwaitAll from './AwaitAll';
export { AwaitAll };
import EventLoop_commonKt from './EventLoop_commonKt';
export { EventLoop_commonKt };
export function getClassSimpleName(param0: Object): string;
export function getHexAddress(param0: Object): string;
export function toDebugString(param0: Continuation<any>): string;
import internal from './internal';
export { internal };
import DiagnosticCoroutineContextException from './DiagnosticCoroutineContextException';
export { DiagnosticCoroutineContextException };
import CoroutineName from './CoroutineName';
export { CoroutineName };
import LazyStandaloneCoroutine from './LazyStandaloneCoroutine';
export { LazyStandaloneCoroutine };
import BuildersKt__BuildersKt from './BuildersKt__BuildersKt';
export { BuildersKt__BuildersKt };
import CompletionHandler_commonKt from './CompletionHandler_commonKt';
export { CompletionHandler_commonKt };
export function SupervisorJob(param0: Job): CompletableJob;
export function supervisorScope<R>(param0: Function2<any>, param1: Continuation<any>): Object;
export function SupervisorJob(param0: Job): Job;
import ParentJob from './ParentJob';
export { ParentJob };
export function yield(param0: Continuation<any>): Object;
import EventLoopImplPlatform from './EventLoopImplPlatform';
export { EventLoopImplPlatform };
import RemoveOnCancel from './RemoveOnCancel';
export { RemoveOnCancel };
import ChildHandle from './ChildHandle';
export { ChildHandle };
export var DEBUG_THREAD_NAME_SEPARATOR: java.lang.String
export function newCoroutineContext(param0: CoroutineContext, param1: CoroutineContext): CoroutineContext;
export function hasCopyableElements(param0: CoroutineContext): boolean;
export function withCoroutineContext<T>(param0: CoroutineContext, param1: Object, param2: Function0<any>): Object;
export function updateUndispatchedCompletion(param0: Continuation<any>, param1: CoroutineContext, param2: Object): UndispatchedCoroutine<any>;
export function newCoroutineContext(param0: CoroutineScope, param1: CoroutineContext): CoroutineContext;
export function withContinuationContext<T>(param0: Continuation<any>, param1: Object, param2: Function0<any>): Object;
export function foldCopies(param0: CoroutineContext, param1: CoroutineContext, param2: boolean): CoroutineContext;
export function getCoroutineName(param0: CoroutineContext): string;
export function undispatchedCompletion(param0: CoroutineStackFrame): UndispatchedCoroutine<any>;
import Unconfined from './Unconfined';
export { Unconfined };
import CompletableDeferred from './CompletableDeferred';
export { CompletableDeferred };
import ThreadContextElement from './ThreadContextElement';
export { ThreadContextElement };
import CancellableContinuation from './CancellableContinuation';
export { CancellableContinuation };
import ResumeOnCompletion from './ResumeOnCompletion';
export { ResumeOnCompletion };
import ThreadState from './ThreadState';
export { ThreadState };
export var RESUME_TOKEN: kotlinx.coroutines.internal.Symbol
export var RESUMED: int
export var SUSPENDED: int
export var UNDECIDED: int
import CopyableThreadContextElement from './CopyableThreadContextElement';
export { CopyableThreadContextElement };
export function addSuppressedThrowable(param0: Throwable, param1: Throwable): void;
export function CancellationException(param0: string, param1: Throwable): CancellationException;
import InvokeOnCancel from './InvokeOnCancel';
export { InvokeOnCancel };
import DefaultExecutor from './DefaultExecutor';
export { DefaultExecutor };
import TimeoutCoroutine from './TimeoutCoroutine';
export { TimeoutCoroutine };
import SupervisorJobImpl from './SupervisorJobImpl';
export { SupervisorJobImpl };
export function asContextElement<T>(param0: ThreadLocal<any>, param1: Object): ThreadContextElement<any>;
export function isPresent(param0: ThreadLocal<any>, param1: Continuation<any>): Object;
export function ensurePresent(param0: ThreadLocal<any>, param1: Continuation<any>): Object;
export var MODE_ATOMIC: int
export var MODE_CANCELLABLE: int
export var MODE_CANCELLABLE_REUSABLE: int
export var MODE_UNDISPATCHED: int
export var MODE_UNINITIALIZED: int
export function resume<T>(param0: DispatchedTask<any>, param1: Continuation<any>, param2: boolean): void;
export function dispatch<T>(param0: DispatchedTask<any>, param1: number): void;
export function runUnconfinedEventLoop(param0: DispatchedTask<any>, param1: EventLoop, param2: Function0<any>): void;
export function isReusableMode(param0: number): boolean;
export function resumeWithStackTrace(param0: Continuation<any>, param1: Throwable): void;
export function isCancellableMode(param0: number): boolean;
export function resumeUnconfined(param0: DispatchedTask<any>): void;
export var timeSource: kotlinx.coroutines.AbstractTimeSource
export function nanoTime(): number;
export function wrapTask(param0: Runnable): Runnable;
export function trackTask(): void;
export function parkNanos(param0: Object, param1: number): void;
export function unTrackTask(): void;
export function unpark(param0: Thread): void;
export function getTimeSource(): AbstractTimeSource;
export function unregisterTimeLoopThread(): void;
export function setTimeSource(param0: AbstractTimeSource): void;
export function currentTimeMillis(): number;
export function registerTimeLoopThread(): void;
import ResumeUndispatchedRunnable from './ResumeUndispatchedRunnable';
export { ResumeUndispatchedRunnable };
import CoroutineScope from './CoroutineScope';
export { CoroutineScope };
import ThreadLocalEventLoop from './ThreadLocalEventLoop';
export { ThreadLocalEventLoop };
import SelectJoinOnCompletion from './SelectJoinOnCompletion';
export { SelectJoinOnCompletion };
import EventLoop from './EventLoop';
export { EventLoop };
import SupervisorCoroutine from './SupervisorCoroutine';
export { SupervisorCoroutine };
import BlockingEventLoop from './BlockingEventLoop';
export { BlockingEventLoop };
export function newFixedThreadPoolContext(param0: number, param1: string): ExecutorCoroutineDispatcher;
export function newSingleThreadContext(param0: string): ExecutorCoroutineDispatcher;
import CancelledContinuation from './CancelledContinuation';
export { CancelledContinuation };
export function afterTask(param0: TaskContext): void;
export function getTaskContext(param0: Task): TaskContext;
import ChildContinuation from './ChildContinuation';
export { ChildContinuation };
import LazyDeferredCoroutine from './LazyDeferredCoroutine';
export { LazyDeferredCoroutine };
import Dispatchers from './Dispatchers';
export { Dispatchers };
import DisposableHandle from './DisposableHandle';
export { DisposableHandle };
import BuildersKt__Builders_commonKt from './BuildersKt__Builders_commonKt';
export { BuildersKt__Builders_commonKt };
import CompletedWithCancellation from './CompletedWithCancellation';
export { CompletedWithCancellation };
import DeferredCoroutine from './DeferredCoroutine';
export { DeferredCoroutine };
import FlowPreview from './FlowPreview';
export { FlowPreview };
import CoroutinesInternalError from './CoroutinesInternalError';
export { CoroutinesInternalError };
import JobKt__FutureKt from './JobKt__FutureKt';
export { JobKt__FutureKt };
import Deferred from './Deferred';
export { Deferred };
import InvokeOnCancelling from './InvokeOnCancelling';
export { InvokeOnCancelling };
import intrinsics from './intrinsics';
export { intrinsics };
import InternalCoroutinesApi from './InternalCoroutinesApi';
export { InternalCoroutinesApi };
import CancelHandlerBase from './CancelHandlerBase';
export { CancelHandlerBase };
export function delay(param0: number, param1: Continuation<any>): Object;
export function toDelayMillis-LRDsOJo(param0: number): number;
export function awaitCancellation(param0: Continuation<any>): Object;
export function delay-VtjQ1oo(param0: number, param1: Continuation<any>): Object;
export function getDelay(param0: CoroutineContext): Delay;
import Delay from './Delay';
export { Delay };
export function completeWith<T>(param0: CompletableDeferred<any>, param1: Object): boolean;
export function CompletableDeferred<T>(param0: Job): CompletableDeferred<any>;
export function CompletableDeferred<T>(param0: Object): CompletableDeferred<any>;
import CoroutineExceptionHandler from './CoroutineExceptionHandler';
export { CoroutineExceptionHandler };
import SelectAwaitOnCompletion from './SelectAwaitOnCompletion';
export { SelectAwaitOnCompletion };
import CoroutineStart from './CoroutineStart';
export { CoroutineStart };
import scheduling from './scheduling';
export { scheduling };
import CancelHandler from './CancelHandler';
export { CancelHandler };
import ExperimentalCoroutinesApi from './ExperimentalCoroutinesApi';
export { ExperimentalCoroutinesApi };
import CompletedContinuation from './CompletedContinuation';
export { CompletedContinuation };
import Job from './Job';
export { Job };
export var FINISHED: int
export var INTERRUPTING: int
export var INTERRUPTED: int
export var WORKING: int
export function runInterruptible<T>(param0: CoroutineContext, param1: Function0<any>, param2: Continuation<any>): Object;
export function runInterruptibleInExpectedContext<T>(param0: CoroutineContext, param1: Function0<any>): Object;
export var EMPTY_ACTIVE: kotlinx.coroutines.Empty
export var SEALED: kotlinx.coroutines.internal.Symbol
export var COMPLETING_WAITING_CHILDREN: kotlinx.coroutines.internal.Symbol
export var COMPLETING_RETRY: kotlinx.coroutines.internal.Symbol
export var EMPTY_NEW: kotlinx.coroutines.Empty
export var RETRY: int
export var TRUE: int
export var COMPLETING_ALREADY: kotlinx.coroutines.internal.Symbol
export var FALSE: int
export var TOO_LATE_TO_CANCEL: kotlinx.coroutines.internal.Symbol
export function boxIncomplete(param0: Object): Object;
export function unboxState(param0: Object): Object;
import JobKt from './JobKt';
export { JobKt };
import DispatchedCoroutine from './DispatchedCoroutine';
export { DispatchedCoroutine };
import CancelFutureOnCancel from './CancelFutureOnCancel';
export { CancelFutureOnCancel };
import NonDisposableHandle from './NonDisposableHandle';
export { NonDisposableHandle };
import DisposableFutureHandle from './DisposableFutureHandle';
export { DisposableFutureHandle };
import CopyableThrowable from './CopyableThrowable';
export { CopyableThrowable };
import sync from './sync';
export { sync };
import Active from './Active';
export { Active };
import DispatcherExecutor from './DispatcherExecutor';
export { DispatcherExecutor };
import BeforeResumeCancelHandler from './BeforeResumeCancelHandler';
export { BeforeResumeCancelHandler };
import ChildHandleNode from './ChildHandleNode';
export { ChildHandleNode };
import channels from './channels';
export { channels };
import JobSupport from './JobSupport';
export { JobSupport };
import ResumeAwaitOnCompletion from './ResumeAwaitOnCompletion';
export { ResumeAwaitOnCompletion };
import UndispatchedCoroutine from './UndispatchedCoroutine';
export { UndispatchedCoroutine };
import CancellableContinuationImpl from './CancellableContinuationImpl';
export { CancellableContinuationImpl };
import AbstractTimeSource from './AbstractTimeSource';
export { AbstractTimeSource };
import NotCompleted from './NotCompleted';
export { NotCompleted };
import NonCancellable from './NonCancellable';
export { NonCancellable };
import JobNode from './JobNode';
export { JobNode };
import GlobalScope from './GlobalScope';
export { GlobalScope };
import ExecutorCoroutineDispatcher from './ExecutorCoroutineDispatcher';
export { ExecutorCoroutineDispatcher };
export function asExecutor(param0: CoroutineDispatcher): Executor;
export function from(param0: ExecutorService): ExecutorCoroutineDispatcher;
export function from(param0: Executor): CoroutineDispatcher;
import YieldContext from './YieldContext';
export { YieldContext };
export var IO_PARALLELISM_PROPERTY_NAME: java.lang.String
import BlockingCoroutine from './BlockingCoroutine';
export { BlockingCoroutine };
import InvokeOnCompletion from './InvokeOnCompletion';
export { InvokeOnCompletion };
import Empty from './Empty';
export { Empty };
export function processNextEventInCurrentThread(): number;
export function createEventLoop(): EventLoop;
export function platformAutoreleasePool(param0: Function0<any>): void;
import UndispatchedMarker from './UndispatchedMarker';
export { UndispatchedMarker };
import IncompleteStateBox from './IncompleteStateBox';
export { IncompleteStateBox };
import CompletableJob from './CompletableJob';
export { CompletableJob };
export var DEBUG_PROPERTY_VALUE_OFF: java.lang.String
export var COROUTINE_ID: java.util.concurrent.atomic.AtomicLong
export var STACKTRACE_RECOVERY_PROPERTY_NAME: java.lang.String
export var DEBUG_PROPERTY_VALUE_AUTO: java.lang.String
export var ASSERTIONS_ENABLED: boolean
export var DEBUG: boolean
export var DEBUG_PROPERTY_VALUE_ON: java.lang.String
export var DEBUG_PROPERTY_NAME: java.lang.String
export var RECOVER_STACK_TRACES: boolean
export function getASSERTIONS_ENABLED(): boolean;
export function getRECOVER_STACK_TRACES(): boolean;
export function resetCoroutineId(): void;
export function assert(param0: Function0<any>): void;
export function getDEBUG(): boolean;
export function getCOROUTINE_ID(): AtomicLong;
import Incomplete from './Incomplete';
export { Incomplete };
import ExecutorCoroutineDispatcherImpl from './ExecutorCoroutineDispatcherImpl';
export { ExecutorCoroutineDispatcherImpl };
import debug from './debug';
export { debug };
import ChildJob from './ChildJob';
export { ChildJob };
export function toState<T>(param0: Object, param1: Function1<any>): Object;
export function recoverResult<T>(param0: Object, param1: Continuation<any>): Object;
export function toState<T>(param0: Object, param1: CancellableContinuation<any>): Object;
import JobKt__JobKt from './JobKt__JobKt';
export { JobKt__JobKt };
import InactiveNodeList from './InactiveNodeList';
export { InactiveNodeList };
import DisposeOnCompletion from './DisposeOnCompletion';
export { DisposeOnCompletion };
import CompletionHandlerException from './CompletionHandlerException';
export { CompletionHandlerException };
import CompletableDeferredImpl from './CompletableDeferredImpl';
export { CompletableDeferredImpl };
export function getAsHandler(param0: CancelHandlerBase): Function1<any>;
export function getAsHandler(param0: CompletionHandlerBase): Function1<any>;
export function invokeIt(param0: Function1<any>, param1: Throwable): void;
import CompletedExceptionally from './CompletedExceptionally';
export { CompletedExceptionally };
import BuildersKt from './BuildersKt';
export { BuildersKt };
export function currentCoroutineContext(param0: Continuation<any>): Object;
export function cancel(param0: CoroutineScope, param1: string, param2: Throwable): void;
export function cancel(param0: CoroutineScope, param1: CancellationException): void;
export function isActive(param0: CoroutineScope): boolean;
export function CoroutineScope(param0: CoroutineContext): CoroutineScope;
export function coroutineScope<R>(param0: Function2<any>, param1: Continuation<any>): Object;
export function plus(param0: CoroutineScope, param1: CoroutineContext): CoroutineScope;
export function MainScope(): CoroutineScope;
export function ensureActive(param0: CoroutineScope): void;
import TimeoutCancellationException from './TimeoutCancellationException';
export { TimeoutCancellationException };
