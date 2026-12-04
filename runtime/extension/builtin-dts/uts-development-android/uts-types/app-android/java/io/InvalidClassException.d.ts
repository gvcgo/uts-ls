import ObjectStreamException from '../../java/io/ObjectStreamException';
import Class from '../../java/lang/Class';
export default class InvalidClassException extends ObjectStreamException {
    public static class: Class<InvalidClassException>;
    public classname: string;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public getMessage(): string;
}
