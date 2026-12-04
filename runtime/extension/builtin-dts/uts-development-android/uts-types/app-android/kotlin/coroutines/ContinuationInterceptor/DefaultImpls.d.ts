import Continuation from '../../../kotlin/coroutines/Continuation';
import Element from '../../../kotlin/coroutines/CoroutineContext/Element';
import ContinuationInterceptor from '../../../kotlin/coroutines/ContinuationInterceptor';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static releaseInterceptedContinuation(param0: ContinuationInterceptor, param1: Continuation<any>): void;
    public static minusKey(param0: ContinuationInterceptor, param1: Key<any>): CoroutineContext;
    public static get<E>(param0: ContinuationInterceptor, param1: Key<any>): Element | undefined;
    public static plus(param0: ContinuationInterceptor, param1: CoroutineContext): CoroutineContext;
    public static fold<R>(param0: ContinuationInterceptor, param1: Object, param2: Function2<any>): Object;
}
