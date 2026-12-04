import Date from '../../../../../../java/util/Date';
import TimeZone from '../../../../../../java/util/TimeZone';
import ParsePosition from '../../../../../../java/text/ParsePosition';
import StringBuilder from '../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../java/lang/Class';
export default class ISO8601Utils {
    public static class: Class<ISO8601Utils>;
    public constructor();
    public static parse(param0: string, param1: ParsePosition): Date;
    public static format(param0: Date): string;
    public static format(param0: Date, param1: boolean): string;
    public static format(param0: Date, param1: boolean, param2: TimeZone): string;
}
