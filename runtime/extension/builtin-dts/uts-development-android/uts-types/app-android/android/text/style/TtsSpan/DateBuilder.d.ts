import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
import Integer from '../../../../java/lang/Integer';
export default class DateBuilder extends SemioticClassBuilder {
    public static class: Class<DateBuilder>;
    public constructor();
    public constructor(param0: Integer, param1: Integer, param2: Integer, param3: Integer);
    public setMonth(param0: number): DateBuilder;
    public setDay(param0: number): DateBuilder;
    public setWeekday(param0: number): DateBuilder;
    public setYear(param0: number): DateBuilder;
}
