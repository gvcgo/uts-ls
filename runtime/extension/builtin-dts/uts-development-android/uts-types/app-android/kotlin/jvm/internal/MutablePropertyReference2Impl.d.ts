import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MutablePropertyReference2 from '../../../kotlin/jvm/internal/MutablePropertyReference2';
export default class MutablePropertyReference2Impl extends MutablePropertyReference2 {
    public static class: Class<MutablePropertyReference2Impl>;
    public constructor(param0: KDeclarationContainer, param1: string, param2: string);
    public constructor(param0: Class<any>, param1: string, param2: string, param3: number);
    public get(param0: Object, param1: Object): Object;
    public set(param0: Object, param1: Object, param2: Object): void;
}
