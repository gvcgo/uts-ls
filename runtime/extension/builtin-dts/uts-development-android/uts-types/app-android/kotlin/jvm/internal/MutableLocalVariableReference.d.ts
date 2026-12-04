import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MutablePropertyReference0 from '../../../kotlin/jvm/internal/MutablePropertyReference0';
export default class MutableLocalVariableReference extends MutablePropertyReference0 {
    public static class: Class<MutableLocalVariableReference>;
    public constructor();
    public set(param0: Object | undefined): void;
    public getOwner(): KDeclarationContainer;
    public get(): Object | undefined;
}
