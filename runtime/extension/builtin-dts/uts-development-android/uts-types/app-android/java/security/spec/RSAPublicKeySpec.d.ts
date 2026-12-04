import KeySpec from '../../../java/security/spec/KeySpec';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
export default class RSAPublicKeySpec implements KeySpec {
    public static class: Class<RSAPublicKeySpec>;
    public constructor(param0: BigInteger, param1: BigInteger);
    public getModulus(): BigInteger;
    public getPublicExponent(): BigInteger;
}
