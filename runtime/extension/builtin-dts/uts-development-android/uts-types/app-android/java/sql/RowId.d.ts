import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface RowId {
    toString(): string;
    equals(param0: Object): boolean;
    getBytes(): number[];
    hashCode(): number;
}
