import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class RSAOtherPrimeInfo {
    public static class: Class<RSAOtherPrimeInfo>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger);
    public getCrtCoefficient(): BigInteger;
    public getPrime(): BigInteger;
    public getExponent(): BigInteger;
}
