import Class from '../../../java/lang/Class';
import IllegalArgumentException from '../../../java/lang/IllegalArgumentException';
export default class UnsupportedCharsetException extends IllegalArgumentException {
    public static class: Class<UnsupportedCharsetException>;
    public constructor(param0: string);
    public getCharsetName(): string;
}
