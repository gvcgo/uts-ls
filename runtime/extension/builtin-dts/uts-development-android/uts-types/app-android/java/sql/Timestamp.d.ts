import Date from '../../java/util/Date';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Timestamp extends Date {
    public static class: Class<Timestamp>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number);
    public setTime(param0: number): void;
    public toString(): string;
    public equals(param0: Object): boolean;
    public equals(param0: Timestamp): boolean;
    public before(param0: Timestamp): boolean;
    public getTime(): number;
    public compareTo(param0: Timestamp): number;
    public getNanos(): number;
    public after(param0: Timestamp): boolean;
    public compareTo(param0: Object): number;
    public compareTo(param0: Date): number;
    public setNanos(param0: number): void;
    public hashCode(): number;
    public static valueOf(param0: string): Timestamp;
}
