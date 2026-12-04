import Continuation from '../../../../kotlin/coroutines/Continuation';
import BaseContinuationImpl from '../../../../kotlin/coroutines/jvm/internal/BaseContinuationImpl';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class RestrictedContinuationImpl extends BaseContinuationImpl {
    public static class: Class<RestrictedContinuationImpl>;
    public constructor(param0: Continuation<any> | undefined);
    public getContext(): CoroutineContext;
}
