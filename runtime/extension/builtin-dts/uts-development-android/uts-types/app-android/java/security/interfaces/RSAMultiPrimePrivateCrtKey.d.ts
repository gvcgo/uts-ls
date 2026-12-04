import RSAPrivateKey from '../../../java/security/interfaces/RSAPrivateKey';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import RSAOtherPrimeInfo from '../../../java/security/spec/RSAOtherPrimeInfo';
export default interface RSAMultiPrimePrivateCrtKey extends RSAPrivateKey {
    static serialVersionUID: number;
    getPrimeExponentP(): BigInteger;
    getCrtCoefficient(): BigInteger;
    getPrimeExponentQ(): BigInteger;
    getPrimeQ(): BigInteger;
    getOtherPrimeInfo(): RSAOtherPrimeInfo[];
    getPublicExponent(): BigInteger;
    getPrimeP(): BigInteger;
}
