import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class IllegalFormatConversionException extends IllegalFormatException {
    public static class: Class<IllegalFormatConversionException>;
    public constructor(param0: string, param1: Class<any>);
    public getConversion(): string;
    public getArgumentClass(): Class<any>;
    public getMessage(): string;
}
