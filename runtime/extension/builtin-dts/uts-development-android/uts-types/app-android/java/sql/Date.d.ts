import Date from '../../java/util/Date';
import Class from '../../java/lang/Class';
export default class Date extends Date {
    public static class: Class<Date>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number, param2: number);
    public setTime(param0: number): void;
    public toString(): string;
    public setMinutes(param0: number): void;
    public getSeconds(): number;
    public getMinutes(): number;
    public getHours(): number;
    public setHours(param0: number): void;
    public setSeconds(param0: number): void;
    public static valueOf(param0: string): Date;
}
