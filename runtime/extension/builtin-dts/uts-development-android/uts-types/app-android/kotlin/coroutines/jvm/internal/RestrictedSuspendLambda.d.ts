import Continuation from '../../../../kotlin/coroutines/Continuation';
import RestrictedContinuationImpl from '../../../../kotlin/coroutines/jvm/internal/RestrictedContinuationImpl';
import Class from '../../../../java/lang/Class';
import SuspendFunction from '../../../../kotlin/coroutines/jvm/internal/SuspendFunction';
import FunctionBase from '../../../../kotlin/jvm/internal/FunctionBase';
export default class RestrictedSuspendLambda extends RestrictedContinuationImpl implements FunctionBase, SuspendFunction {
    public static class: Class<RestrictedSuspendLambda>;
    public constructor(param0: number);
    public constructor(param0: number, param1: Continuation<any> | undefined);
    public toString(): string;
    public getArity(): number;
}
