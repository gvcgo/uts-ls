import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Number from '../../../java/lang/Number';
import MeasureUnit from '../../../android/icu/util/MeasureUnit';
export default class Measure {
    public static class: Class<Measure>;
    public constructor(param0: Number, param1: MeasureUnit);
    public getNumber(): Number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getUnit(): MeasureUnit;
    public hashCode(): number;
}
