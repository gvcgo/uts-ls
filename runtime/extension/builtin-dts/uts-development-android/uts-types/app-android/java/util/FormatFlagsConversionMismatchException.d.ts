import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class FormatFlagsConversionMismatchException extends IllegalFormatException {
    public static class: Class<FormatFlagsConversionMismatchException>;
    public constructor(param0: string, param1: string);
    public getConversion(): string;
    public getFlags(): string;
    public getMessage(): string;
}
