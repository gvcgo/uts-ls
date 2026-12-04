import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class Attribute implements Serializable {
    public static class: Class<Attribute>;
    public static LANGUAGE: Attribute;
    public static READING: Attribute;
    public static INPUT_METHOD_SEGMENT: Attribute;
    protected constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    protected getName(): string;
    protected readResolve(): Object;
    public hashCode(): number;
}
