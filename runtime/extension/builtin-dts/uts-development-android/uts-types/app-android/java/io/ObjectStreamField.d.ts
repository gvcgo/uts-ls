import Class from '../../java/lang/Class';
import Object from '../../java/lang/Object';
import Comparable from '../../java/lang/Comparable';
export default class ObjectStreamField implements Comparable {
    public static class: Class<ObjectStreamField>;
    public constructor(param0: string, param1: Class<any>, param2: boolean);
    public constructor(param0: string, param1: Class<any>);
    public isPrimitive(): boolean;
    public toString(): string;
    public getTypeString(): string;
    public isUnshared(): boolean;
    public getTypeCode(): string;
    public getOffset(): number;
    public getName(): string;
    public compareTo(param0: Object): number;
    protected setOffset(param0: number): void;
    public getType(): Class<any>;
}
