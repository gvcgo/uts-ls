import KFunction from '../../../kotlin/reflect/KFunction';
import CallableReference from '../../../kotlin/jvm/internal/CallableReference';
import Object from '../../../java/lang/Object';
import KCallable from '../../../kotlin/reflect/KCallable';
import Class from '../../../java/lang/Class';
import FunctionBase from '../../../kotlin/jvm/internal/FunctionBase';
export default class FunctionReference extends CallableReference implements FunctionBase, KFunction {
    public static class: Class<FunctionReference>;
    public constructor(param0: number);
    public constructor(param0: number, param1: Object, param2: Class<any>, param3: string, param4: string, param5: number);
    public constructor(param0: number, param1: Object);
    public toString(): string;
    public getArity(): number;
    public equals(param0: Object): boolean;
    public isOperator(): boolean;
    protected getReflected(): KCallable<any>;
    public isExternal(): boolean;
    public isInline(): boolean;
    public isInfix(): boolean;
    protected getReflected(): KFunction<any>;
    protected computeReflected(): KCallable<any>;
    public isSuspend(): boolean;
    public hashCode(): number;
}
