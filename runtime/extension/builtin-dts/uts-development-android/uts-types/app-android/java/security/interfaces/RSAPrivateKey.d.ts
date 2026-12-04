import RSAKey from '../../../java/security/interfaces/RSAKey';
import PrivateKey from '../../../java/security/PrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface RSAPrivateKey extends PrivateKey, RSAKey {
    static serialVersionUID: number;
    getPrivateExponent(): BigInteger;
}
