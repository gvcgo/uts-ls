import Class from '../../../java/lang/Class';
import IllegalArgumentException from '../../../java/lang/IllegalArgumentException';
export default class IllegalCharsetNameException extends IllegalArgumentException {
    public static class: Class<IllegalCharsetNameException>;
    public constructor(param0: string);
    public getCharsetName(): string;
}
