import Attribute from '../../../java/security/KeyStore/Entry/Attribute';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default interface Entry {
    static Attribute: typeof Attribute;
    getAttributes(): Set<any>;
}
