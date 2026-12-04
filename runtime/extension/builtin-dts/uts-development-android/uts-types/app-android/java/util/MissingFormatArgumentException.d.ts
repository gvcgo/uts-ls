import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class MissingFormatArgumentException extends IllegalFormatException {
    public static class: Class<MissingFormatArgumentException>;
    public constructor(param0: string);
    public getFormatSpecifier(): string;
    public getMessage(): string;
}
