import RSAPrivateKey from '../../../java/security/interfaces/RSAPrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default interface RSAPrivateCrtKey extends RSAPrivateKey {
    static serialVersionUID: number;
    getPrimeExponentP(): BigInteger;
    getCrtCoefficient(): BigInteger;
    getPrimeExponentQ(): BigInteger;
    getPrimeQ(): BigInteger;
    getPublicExponent(): BigInteger;
    getPrimeP(): BigInteger;
}
