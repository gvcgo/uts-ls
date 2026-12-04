import ECField from '../../../java/security/spec/ECField';
import BigInteger from '../../../java/math/BigInteger';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class ECFieldF2m implements ECField {
    public static class: Class<ECFieldF2m>;
    public constructor(param0: number);
    public constructor(param0: number, param1: BigInteger);
    public constructor(param0: number, param1: number[]);
    public getM(): number;
    public getReductionPolynomial(): BigInteger;
    public equals(param0: Object): boolean;
    public getMidTermsOfReductionPolynomial(): number[];
    public getFieldSize(): number;
    public hashCode(): number;
}
