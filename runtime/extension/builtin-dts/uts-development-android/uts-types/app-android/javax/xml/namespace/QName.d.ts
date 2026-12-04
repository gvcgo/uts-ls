import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class QName implements Serializable {
    public static class: Class<QName>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public constructor(param0: string, param1: string, param2: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getLocalPart(): string;
    public getPrefix(): string;
    public getNamespaceURI(): string;
    public hashCode(): number;
    public static valueOf(param0: string): QName;
}
