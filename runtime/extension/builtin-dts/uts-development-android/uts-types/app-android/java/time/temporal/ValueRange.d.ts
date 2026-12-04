import TemporalField from '../../../java/time/temporal/TemporalField';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class ValueRange implements Serializable {
    public static class: Class<ValueRange>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public isValidValue(param0: number): boolean;
    public getMinimum(): number;
    public getLargestMinimum(): number;
    public isValidIntValue(param0: number): boolean;
    public checkValidIntValue(param0: number, param1: TemporalField): number;
    public isFixed(): boolean;
    public checkValidValue(param0: number, param1: TemporalField): number;
    public getMaximum(): number;
    public isIntValue(): boolean;
    public getSmallestMaximum(): number;
    public hashCode(): number;
    public static of(param0: number, param1: number, param2: number): ValueRange;
    public static of(param0: number, param1: number, param2: number, param3: number): ValueRange;
    public static of(param0: number, param1: number): ValueRange;
}
