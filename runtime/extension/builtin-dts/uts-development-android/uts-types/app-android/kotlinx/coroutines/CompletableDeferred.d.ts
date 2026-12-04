import Throwable from '../../java/lang/Throwable';
import Deferred from '../../kotlinx/coroutines/Deferred';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlinx/coroutines/CompletableDeferred/DefaultImpls';
export default interface CompletableDeferred<T> extends Deferred {
    static DefaultImpls: typeof DefaultImpls;
    complete(param0: Object): boolean;
    completeExceptionally(param0: Throwable): boolean;
}
