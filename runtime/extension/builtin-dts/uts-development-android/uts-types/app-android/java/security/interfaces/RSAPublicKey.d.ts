import RSAKey from '../../../java/security/interfaces/RSAKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import PublicKey from '../../../java/security/PublicKey';
export default interface RSAPublicKey extends PublicKey, RSAKey {
    static serialVersionUID: number;
    getPublicExponent(): BigInteger;
}
