import ECPoint from '../../../java/security/spec/ECPoint';
import BigInteger from '../../../java/math/BigInteger';
import Class from '../../../java/lang/Class';
import EllipticCurve from '../../../java/security/spec/EllipticCurve';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class ECParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<ECParameterSpec>;
    public constructor(param0: EllipticCurve, param1: ECPoint, param2: BigInteger, param3: number);
    public getCofactor(): number;
    public getOrder(): BigInteger;
    public getCurve(): EllipticCurve;
    public getGenerator(): ECPoint;
}
