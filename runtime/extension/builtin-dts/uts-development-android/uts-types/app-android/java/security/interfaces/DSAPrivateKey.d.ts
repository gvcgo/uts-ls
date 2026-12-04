import DSAKey from '../../../java/security/interfaces/DSAKey';
import PrivateKey from '../../../java/security/PrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface DSAPrivateKey extends DSAKey, PrivateKey {
    static serialVersionUID: number;
    getX(): BigInteger;
}
