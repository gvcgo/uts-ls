import Continuation from '../../kotlin/coroutines/Continuation';
import ContinuationInterceptor from '../../kotlin/coroutines/ContinuationInterceptor';
import Key from '../../kotlin/coroutines/CoroutineContext/Key';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../java/lang/Runnable';
import AbstractCoroutineContextElement from '../../kotlin/coroutines/AbstractCoroutineContextElement';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Key from '../../kotlinx/coroutines/CoroutineDispatcher/Key';
import Class from '../../java/lang/Class';
export default class CoroutineDispatcher extends AbstractCoroutineContextElement implements ContinuationInterceptor {
    public static class: Class<CoroutineDispatcher>;
    public static Key: Key;
    static Key: typeof Key;
    public constructor();
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public toString(): string;
    public plus(param0: CoroutineDispatcher): CoroutineDispatcher;
    public dispatchYield(param0: CoroutineContext, param1: Runnable): void;
    public releaseInterceptedContinuation(param0: Continuation<any>): void;
    public isDispatchNeeded(param0: CoroutineContext): boolean;
    public interceptContinuation<T>(param0: Continuation<any>): Continuation<any>;
    public get<E>(param0: Key<any>): Element | undefined;
    public limitedParallelism(param0: number): CoroutineDispatcher;
    public minusKey(param0: Key<any>): CoroutineContext;
}
