import IllegalFormatException from '../../java/util/IllegalFormatException';
import Class from '../../java/lang/Class';
export default class IllegalFormatCodePointException extends IllegalFormatException {
    public static class: Class<IllegalFormatCodePointException>;
    public constructor(param0: number);
    public getCodePoint(): number;
    public getMessage(): string;
}
