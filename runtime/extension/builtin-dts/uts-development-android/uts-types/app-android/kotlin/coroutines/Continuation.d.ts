import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default interface Continuation<T> {
    getContext(): CoroutineContext;
    resumeWith(param0: Object): void;
}
