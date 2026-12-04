import ECField from '../../../java/security/spec/ECField';
import BigInteger from '../../../java/math/BigInteger';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class EllipticCurve {
    public static class: Class<EllipticCurve>;
    public constructor(param0: ECField, param1: BigInteger, param2: BigInteger);
    public constructor(param0: ECField, param1: BigInteger, param2: BigInteger, param3: number[]);
    public getA(): BigInteger;
    public equals(param0: Object): boolean;
    public getSeed(): number[];
    public getB(): BigInteger;
    public getField(): ECField;
    public hashCode(): number;
}
