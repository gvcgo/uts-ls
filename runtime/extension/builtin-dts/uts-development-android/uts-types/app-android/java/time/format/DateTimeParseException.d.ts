import Throwable from '../../../java/lang/Throwable';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import DateTimeException from '../../../java/time/DateTimeException';
export default class DateTimeParseException extends DateTimeException {
    public static class: Class<DateTimeParseException>;
    public constructor(param0: string, param1: CharSequence, param2: number);
    public constructor(param0: string, param1: CharSequence, param2: number, param3: Throwable);
    public getErrorIndex(): number;
    public getParsedString(): string;
}
