import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MutablePropertyReference0 from '../../../kotlin/jvm/internal/MutablePropertyReference0';
export default class MutablePropertyReference0Impl extends MutablePropertyReference0 {
    public static class: Class<MutablePropertyReference0Impl>;
    public constructor(param0: Object, param1: Class<any>, param2: string, param3: string, param4: number);
    public constructor(param0: KDeclarationContainer, param1: string, param2: string);
    public constructor(param0: Class<any>, param1: string, param2: string, param3: number);
    public set(param0: Object): void;
    public get(): Object;
}
