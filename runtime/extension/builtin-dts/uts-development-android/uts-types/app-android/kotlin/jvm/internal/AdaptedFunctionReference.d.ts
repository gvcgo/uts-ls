import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import FunctionBase from '../../../kotlin/jvm/internal/FunctionBase';
import Serializable from '../../../java/io/Serializable';
export default class AdaptedFunctionReference implements FunctionBase, Serializable {
    public static class: Class<AdaptedFunctionReference>;
    protected receiver: Object;
    public constructor(param0: number, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: number, param1: Object, param2: Class<any>, param3: string, param4: string, param5: number);
    public toString(): string;
    public getArity(): number;
    public equals(param0: Object): boolean;
    public getOwner(): KDeclarationContainer;
    public hashCode(): number;
}
