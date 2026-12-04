import Collection from '../../java/util/Collection';
import Class from '../../java/lang/Class';
export default interface KDeclarationContainer {
    getMembers(): Collection<any>;
}
