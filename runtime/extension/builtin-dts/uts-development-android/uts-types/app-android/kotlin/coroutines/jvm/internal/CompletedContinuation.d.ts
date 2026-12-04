import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class CompletedContinuation implements Continuation {
    public static class: Class<CompletedContinuation>;
    public static INSTANCE: CompletedContinuation;
    public static toString(): string;
    public static getContext(): CoroutineContext;
    public static resumeWith(param0: Object): void;
}
