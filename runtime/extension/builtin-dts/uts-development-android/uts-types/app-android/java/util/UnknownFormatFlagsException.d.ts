import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class UnknownFormatFlagsException extends IllegalFormatException {
    public static class: Class<UnknownFormatFlagsException>;
    public constructor(param0: string);
    public getFlags(): string;
    public getMessage(): string;
}
