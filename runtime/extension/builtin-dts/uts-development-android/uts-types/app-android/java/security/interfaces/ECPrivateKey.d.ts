import ECKey from '../../../java/security/interfaces/ECKey';
import PrivateKey from '../../../java/security/PrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface ECPrivateKey extends PrivateKey, ECKey {
    static serialVersionUID: number;
    getS(): BigInteger;
}
