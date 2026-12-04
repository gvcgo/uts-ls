import CharSequence from '../../../../../java/lang/CharSequence';
import Date from '../../../../../java/util/Date';
import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Pattern from '../../../../../java/util/regex/Pattern';
import DateFormat from '../../../../../java/text/DateFormat';
export default class CalendarParsedResult extends ParsedResult {
    public static class: Class<CalendarParsedResult>;
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string, param5: string, param6: string[], param7: string, param8: number, param9: number);
    public getDescription(): string;
    public getEnd(): Date;
    public getDisplayResult(): string;
    public isEndAllDay(): boolean;
    public getLongitude(): number;
    public getLocation(): string;
    public getLatitude(): number;
    public getOrganizer(): string;
    public getAttendees(): string[];
    public getSummary(): string;
    public isStartAllDay(): boolean;
    public getStart(): Date;
}
