import KeySpec from '../../../java/security/spec/KeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class RSAPrivateKeySpec implements KeySpec {
    public static class: Class<RSAPrivateKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger);
    public getModulus(): BigInteger;
    public getPrivateExponent(): BigInteger;
}
