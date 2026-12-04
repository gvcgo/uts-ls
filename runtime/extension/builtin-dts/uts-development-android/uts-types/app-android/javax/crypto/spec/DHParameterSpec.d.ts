import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class DHParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<DHParameterSpec>;
    public constructor(param0: BigInteger, param1: BigInteger);
    public constructor(param0: BigInteger, param1: BigInteger, param2: number);
    public getL(): number;
    public getP(): BigInteger;
    public getG(): BigInteger;
}
