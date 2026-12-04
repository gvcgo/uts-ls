import Cloneable from '../../../java/lang/Cloneable';
import Certificate from '../../../java/security/cert/Certificate';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface CertSelector extends Cloneable {
    clone(): Object;
    match(param0: Certificate): boolean;
}
