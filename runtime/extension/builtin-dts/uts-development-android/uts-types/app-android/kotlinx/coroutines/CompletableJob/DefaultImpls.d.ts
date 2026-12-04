import Element from '../../../kotlin/coroutines/CoroutineContext/Element';
import Job from '../../../kotlinx/coroutines/Job';
import CompletableJob from '../../../kotlinx/coroutines/CompletableJob';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class DefaultImpls {
    public static class: Class<DefaultImpls>;
    public static plus(param0: CompletableJob, param1: CoroutineContext): CoroutineContext;
    public static cancel(param0: CompletableJob): void;
    public static fold<R>(param0: CompletableJob, param1: Object, param2: Function2<any>): Object;
    public static get<E>(param0: CompletableJob, param1: Key<any>): Element | undefined;
    public static plus(param0: CompletableJob, param1: Job): Job;
    public static minusKey(param0: CompletableJob, param1: Key<any>): CoroutineContext;
}
