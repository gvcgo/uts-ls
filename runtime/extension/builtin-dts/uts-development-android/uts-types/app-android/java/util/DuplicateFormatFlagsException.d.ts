import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class DuplicateFormatFlagsException extends IllegalFormatException {
    public static class: Class<DuplicateFormatFlagsException>;
    public constructor(param0: string);
    public getFlags(): string;
    public getMessage(): string;
}
