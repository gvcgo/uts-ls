import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class IllegalFormatPrecisionException extends IllegalFormatException {
    public static class: Class<IllegalFormatPrecisionException>;
    public constructor(param0: number);
    public getPrecision(): number;
    public getMessage(): string;
}
