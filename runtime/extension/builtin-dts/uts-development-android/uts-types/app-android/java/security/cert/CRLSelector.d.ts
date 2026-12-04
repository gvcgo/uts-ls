import Cloneable from '../../../java/lang/Cloneable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CRL from '../../../java/security/cert/CRL';
export default interface CRLSelector extends Cloneable {
    match(param0: CRL): boolean;
    clone(): Object;
}
