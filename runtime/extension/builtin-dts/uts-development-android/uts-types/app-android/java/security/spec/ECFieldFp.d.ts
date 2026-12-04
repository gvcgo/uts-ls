import ECField from '../../../java/security/spec/ECField';
import BigInteger from '../../../java/math/BigInteger';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ECFieldFp implements ECField {
    public static class: Class<ECFieldFp>;
    public constructor(param0: BigInteger);
    public equals(param0: Object): boolean;
    public getFieldSize(): number;
    public getP(): BigInteger;
    public hashCode(): number;
}
