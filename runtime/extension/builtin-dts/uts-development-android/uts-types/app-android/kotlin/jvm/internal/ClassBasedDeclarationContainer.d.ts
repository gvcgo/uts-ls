import KDeclarationContainer from '../../../kotlin/reflect/KDeclarationContainer';
import Class from '../../../java/lang/Class';
export default interface ClassBasedDeclarationContainer extends KDeclarationContainer {
    getJClass(): Class<any>;
}
