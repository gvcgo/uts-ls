import Throwable from '../../java/lang/Throwable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class Failure implements Serializable {
    public static class: Class<Failure>;
    public exception: Throwable;
    public constructor(param0: Throwable);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public hashCode(): number;
}
