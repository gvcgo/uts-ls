import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface FileAttribute<T> {
    name(): string;
    value(): Object;
}
