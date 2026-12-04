import Field from '../../../java/text/Format/Field';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Field extends Field {
    public static class: Class<Field>;
    public static MINUTE: Field;
    public static TIME_ZONE: Field;
    public static WEEK_OF_MONTH: Field;
    public static HOUR0: Field;
    public static MILLISECOND: Field;
    public static DAY_OF_WEEK: Field;
    public static DAY_OF_MONTH: Field;
    public static AM_PM: Field;
    public static ERA: Field;
    public static HOUR1: Field;
    public static DAY_OF_WEEK_IN_MONTH: Field;
    public static DAY_OF_YEAR: Field;
    public static HOUR_OF_DAY1: Field;
    public static WEEK_OF_YEAR: Field;
    public static YEAR: Field;
    public static HOUR_OF_DAY0: Field;
    public static MONTH: Field;
    public static SECOND: Field;
    protected constructor(param0: string, param1: number);
    public getCalendarField(): number;
    protected readResolve(): Object;
    public static ofCalendarField(param0: number): Field;
}
