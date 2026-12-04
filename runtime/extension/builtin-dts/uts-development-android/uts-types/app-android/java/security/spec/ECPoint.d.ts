import BigInteger from '../../../java/math/BigInteger';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ECPoint {
    public static class: Class<ECPoint>;
    public static POINT_INFINITY: ECPoint;
    public constructor(param0: BigInteger, param1: BigInteger);
    public getAffineX(): BigInteger;
    public equals(param0: Object): boolean;
    public getAffineY(): BigInteger;
    public hashCode(): number;
}
