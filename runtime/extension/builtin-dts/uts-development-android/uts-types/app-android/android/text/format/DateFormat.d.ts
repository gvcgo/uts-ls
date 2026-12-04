import Context from '../../../android/content/Context';
import CharSequence from '../../../java/lang/CharSequence';
import Date from '../../../java/util/Date';
import Calendar from '../../../java/util/Calendar';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
import DateFormat from '../../../java/text/DateFormat';
export default class DateFormat {
    public static class: Class<DateFormat>;
    public constructor();
    public static getBestDateTimePattern(param0: Locale, param1: string): string;
    public static format(param0: CharSequence, param1: number): CharSequence;
    public static format(param0: CharSequence, param1: Calendar): CharSequence;
    public static getLongDateFormat(param0: Context): DateFormat;
    public static format(param0: CharSequence, param1: Date): CharSequence;
    public static is24HourFormat(param0: Context): boolean;
    public static getDateFormatOrder(param0: Context): string[];
    public static getTimeFormat(param0: Context): DateFormat;
    public static getDateFormat(param0: Context): DateFormat;
    public static getMediumDateFormat(param0: Context): DateFormat;
}
