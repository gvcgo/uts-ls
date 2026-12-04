import Class from '../../java/lang/Class';
import ObjectStreamField from '../../java/io/ObjectStreamField';
import Serializable from '../../java/io/Serializable';
export default class ObjectStreamClass implements Serializable {
    public static class: Class<ObjectStreamClass>;
    public static NO_FIELDS: ObjectStreamField[];
    public constructor();
    public forClass(): Class<any>;
    public getSerialVersionUID(): number;
    public getFields(): ObjectStreamField[];
    public toString(): string;
    public getField(param0: string): ObjectStreamField;
    public getName(): string;
    public static lookup(param0: Class<any>): ObjectStreamClass;
    public static lookupAny(param0: Class<any>): ObjectStreamClass;
}
