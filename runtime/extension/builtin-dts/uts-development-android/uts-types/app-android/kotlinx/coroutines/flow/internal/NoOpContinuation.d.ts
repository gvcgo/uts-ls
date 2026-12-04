import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class NoOpContinuation implements Continuation {
    public static class: Class<NoOpContinuation>;
    public static INSTANCE: NoOpContinuation;
    public static getContext(): CoroutineContext;
    public static resumeWith(param0: Object): void;
}
