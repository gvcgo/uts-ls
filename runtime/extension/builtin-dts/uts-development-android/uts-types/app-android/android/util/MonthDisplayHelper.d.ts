import Class from '../../java/lang/Class';
export default class MonthDisplayHelper {
    public static class: Class<MonthDisplayHelper>;
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number);
    public getFirstDayOfMonth(): number;
    public getColumnOf(param0: number): number;
    public isWithinCurrentMonth(param0: number, param1: number): boolean;
    public getDayAt(param0: number, param1: number): number;
    public getMonth(): number;
    public getDigitsForRow(param0: number): number[];
    public getRowOf(param0: number): number;
    public getWeekStartDay(): number;
    public previousMonth(): void;
    public getYear(): number;
    public nextMonth(): void;
    public getOffset(): number;
    public getNumberOfDaysInMonth(): number;
}
