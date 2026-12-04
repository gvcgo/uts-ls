import RSAPrivateKeySpec from '../../../java/security/spec/RSAPrivateKeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class RSAPrivateCrtKeySpec extends RSAPrivateKeySpec {
    public static class: Class<RSAPrivateCrtKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger, param3: BigInteger, param4: BigInteger, param5: BigInteger, param6: BigInteger, param7: BigInteger);
    public getPrimeExponentP(): BigInteger;
    public getCrtCoefficient(): BigInteger;
    public getPrimeExponentQ(): BigInteger;
    public getPrimeQ(): BigInteger;
    public getPublicExponent(): BigInteger;
    public getPrimeP(): BigInteger;
}
