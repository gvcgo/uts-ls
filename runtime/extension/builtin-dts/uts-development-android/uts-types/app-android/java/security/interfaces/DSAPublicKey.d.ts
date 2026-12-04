import DSAKey from '../../../java/security/interfaces/DSAKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import PublicKey from '../../../java/security/PublicKey';
export default interface DSAPublicKey extends DSAKey, PublicKey {
    static serialVersionUID: number;
    getY(): BigInteger;
}
