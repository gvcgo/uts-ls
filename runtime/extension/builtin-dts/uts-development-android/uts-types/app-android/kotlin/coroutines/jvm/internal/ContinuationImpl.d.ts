import Continuation from '../../../../kotlin/coroutines/Continuation';
import BaseContinuationImpl from '../../../../kotlin/coroutines/jvm/internal/BaseContinuationImpl';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class ContinuationImpl extends BaseContinuationImpl {
    public static class: Class<ContinuationImpl>;
    public constructor(param0: Continuation<any> | undefined);
    public constructor(param0: Continuation<any> | undefined, param1: CoroutineContext | undefined);
    public getContext(): CoroutineContext;
    protected releaseIntercepted(): void;
    public intercepted(): Continuation<any>;
}
