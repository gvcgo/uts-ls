import ContinuationImpl from '../../../../kotlin/coroutines/jvm/internal/ContinuationImpl';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import Class from '../../../../java/lang/Class';
import SuspendFunction from '../../../../kotlin/coroutines/jvm/internal/SuspendFunction';
import FunctionBase from '../../../../kotlin/jvm/internal/FunctionBase';
export default class SuspendLambda extends ContinuationImpl implements FunctionBase, SuspendFunction {
    public static class: Class<SuspendLambda>;
    public constructor(param0: number);
    public constructor(param0: number, param1: Continuation<any> | undefined);
    public toString(): string;
    public getArity(): number;
}
