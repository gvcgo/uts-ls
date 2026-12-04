import KFunction from '../../../kotlin/reflect/KFunction';
import KCallable from '../../../kotlin/reflect/KCallable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import FunctionReference from '../../../kotlin/jvm/internal/FunctionReference';
import Serializable from '../../../java/io/Serializable';
export default class FunInterfaceConstructorReference extends FunctionReference implements Serializable {
    public static class: Class<FunInterfaceConstructorReference>;
    public constructor(param0: Class<any>);
    protected getReflected(): KCallable<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    protected getReflected(): KFunction<any>;
    public hashCode(): number;
}
