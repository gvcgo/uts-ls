import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import FunctionReference from '../../../kotlin/jvm/internal/FunctionReference';
export default class FunctionReferenceImpl extends FunctionReference {
    public static class: Class<FunctionReferenceImpl>;
    public constructor(param0: number, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: number, param1: Object, param2: Class<any>, param3: string, param4: string, param5: number);
    public constructor(param0: number, param1: KDeclarationContainer, param2: string, param3: string);
}
