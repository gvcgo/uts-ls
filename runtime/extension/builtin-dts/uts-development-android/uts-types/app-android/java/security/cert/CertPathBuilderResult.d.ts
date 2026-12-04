import Cloneable from '../../../java/lang/Cloneable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CertPath from '../../../java/security/cert/CertPath';
export default interface CertPathBuilderResult extends Cloneable {
    clone(): Object;
    getCertPath(): CertPath;
}
