import Field from '../../../java/text/Format/Field';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Field extends Field {
    public static class: Class<Field>;
    public static EXPONENT_SYMBOL: Field;
    public static FRACTION: Field;
    public static SIGN: Field;
    public static GROUPING_SEPARATOR: Field;
    public static INTEGER: Field;
    public static EXPONENT_SIGN: Field;
    public static DECIMAL_SEPARATOR: Field;
    public static PERMILLE: Field;
    public static PERCENT: Field;
    public static EXPONENT: Field;
    public static CURRENCY: Field;
    protected constructor(param0: string);
    protected readResolve(): Object;
}
