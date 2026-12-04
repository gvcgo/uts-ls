import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class UnknownFormatConversionException extends IllegalFormatException {
    public static class: Class<UnknownFormatConversionException>;
    public constructor(param0: string);
    public getConversion(): string;
    public getMessage(): string;
}
