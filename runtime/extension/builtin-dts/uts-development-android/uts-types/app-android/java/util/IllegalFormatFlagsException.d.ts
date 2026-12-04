import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class IllegalFormatFlagsException extends IllegalFormatException {
    public static class: Class<IllegalFormatFlagsException>;
    public constructor(param0: string);
    public getFlags(): string;
    public getMessage(): string;
}
