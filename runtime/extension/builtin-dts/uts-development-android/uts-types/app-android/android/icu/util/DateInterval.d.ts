import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class DateInterval implements Serializable {
    public static class: Class<DateInterval>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getFromDate(): number;
    public getToDate(): number;
    public hashCode(): number;
}
