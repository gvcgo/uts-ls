import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class WeekData {
    public static class: Class<WeekData>;
    public weekendOnsetMillis: number;
    public weekendCease: number;
    public firstDayOfWeek: number;
    public minimalDaysInFirstWeek: number;
    public weekendCeaseMillis: number;
    public weekendOnset: number;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
