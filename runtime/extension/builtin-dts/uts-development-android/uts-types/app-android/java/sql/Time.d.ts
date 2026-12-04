import Date from '../../java/util/Date';
import Class from '../../java/lang/Class';
export default class Time extends Date {
    public static class: Class<Time>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number, param2: number);
    public setTime(param0: number): void;
    public toString(): string;
    public getYear(): number;
    public getDay(): number;
    public setMonth(param0: number): void;
    public setDate(param0: number): void;
    public getMonth(): number;
    public getDate(): number;
    public setYear(param0: number): void;
    public static valueOf(param0: string): Time;
}
