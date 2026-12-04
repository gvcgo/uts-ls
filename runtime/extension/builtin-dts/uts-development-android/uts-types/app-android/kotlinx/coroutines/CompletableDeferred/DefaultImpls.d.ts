import CompletableDeferred from '../../../kotlinx/coroutines/CompletableDeferred';
import Element from '../../../kotlin/coroutines/CoroutineContext/Element';
import Job from '../../../kotlinx/coroutines/Job';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static fold<T, R>(param0: CompletableDeferred<any>, param1: Object, param2: Function2<any>): Object;
    public static plus<T>(param0: CompletableDeferred<any>, param1: Job): Job;
    public static get<T, E>(param0: CompletableDeferred<any>, param1: Key<any>): Element | undefined;
    public static cancel(param0: CompletableDeferred<any>): void;
    public static minusKey<T>(param0: CompletableDeferred<any>, param1: Key<any>): CoroutineContext;
    public static plus<T>(param0: CompletableDeferred<any>, param1: CoroutineContext): CoroutineContext;
}
