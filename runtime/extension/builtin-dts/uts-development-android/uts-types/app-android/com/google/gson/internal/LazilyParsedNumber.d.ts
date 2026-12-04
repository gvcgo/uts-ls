import ObjectInputStream from '../../../../java/io/ObjectInputStream';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class LazilyParsedNumber extends Number {
    public static class: Class<LazilyParsedNumber>;
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public doubleValue(): number;
    public intValue(): number;
    public longValue(): number;
    public floatValue(): number;
    public hashCode(): number;
}
