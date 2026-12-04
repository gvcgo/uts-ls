import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
import DSAParams from '../../../java/security/interfaces/DSAParams';
export default class DSAParameterSpec implements AlgorithmParameterSpec, DSAParams {
    public static class: Class<DSAParameterSpec>;
    public constructor(param0: BigInteger, param1: BigInteger, param2: BigInteger);
    public getQ(): BigInteger;
    public getP(): BigInteger;
    public getG(): BigInteger;
}
