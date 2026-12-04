import Continuation from '../../kotlin/coroutines/Continuation';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import DefaultImpls from '../../kotlin/coroutines/ContinuationInterceptor/DefaultImpls';
import Class from '../../java/lang/Class';
import Key from '../../kotlin/coroutines/CoroutineContext/Key';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Key from '../../kotlin/coroutines/ContinuationInterceptor/Key';
export default interface ContinuationInterceptor extends Element {
    static Key: Key;
    static DefaultImpls: typeof DefaultImpls;
    static Key: typeof Key;
    releaseInterceptedContinuation(param0: Continuation<any>): void;
    interceptContinuation<T>(param0: Continuation<any>): Continuation<any>;
    get<E>(param0: Key<any>): Element | undefined;
    minusKey(param0: Key<any>): CoroutineContext;
}
