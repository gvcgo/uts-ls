import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class MissingFormatWidthException extends IllegalFormatException {
    public static class: Class<MissingFormatWidthException>;
    public constructor(param0: string);
    public getFormatSpecifier(): string;
    public getMessage(): string;
}
