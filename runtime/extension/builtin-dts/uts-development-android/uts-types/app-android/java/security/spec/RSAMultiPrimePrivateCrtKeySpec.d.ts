import RSAPrivateKeySpec from '../../../java/security/spec/RSAPrivateKeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import RSAOtherPrimeInfo from '../../../java/security/spec/RSAOtherPrimeInfo';
export default class RSAMultiPrimePrivateCrtKeySpec extends RSAPrivateKeySpec {
    public static class: Class<RSAMultiPrimePrivateCrtKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger, param3: BigInteger, param4: BigInteger, param5: BigInteger, param6: BigInteger, param7: BigInteger, param8: RSAOtherPrimeInfo[]);
    public getPrimeExponentP(): BigInteger;
    public getCrtCoefficient(): BigInteger;
    public getPrimeExponentQ(): BigInteger;
    public getPrimeQ(): BigInteger;
    public getOtherPrimeInfo(): RSAOtherPrimeInfo[];
    public getPublicExponent(): BigInteger;
    public getPrimeP(): BigInteger;
}
