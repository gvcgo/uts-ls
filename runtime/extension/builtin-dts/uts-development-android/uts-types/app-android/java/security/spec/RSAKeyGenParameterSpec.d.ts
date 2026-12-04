import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class RSAKeyGenParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<RSAKeyGenParameterSpec>;
    public static F0: BigInteger;
    public static F4: BigInteger;
    public constructor(param0: number, param1: BigInteger);
    public getKeysize(): number;
    public getPublicExponent(): BigInteger;
}
