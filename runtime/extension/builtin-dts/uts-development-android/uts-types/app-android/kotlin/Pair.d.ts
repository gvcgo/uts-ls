import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Serializable from '../java/io/Serializable';
export default class Pair<A, B> implements Serializable {
    public static class: Class<Pair<any, any>>;
    public constructor(param0: Object, param1: Object);
    public toString(): string;
    public component2(): Object;
    public getSecond(): Object;
    public equals(param0: Object | undefined): boolean;
    public getFirst(): Object;
    public component1(): Object;
    public copy(param0: Object, param1: Object): Pair<any, any>;
    public hashCode(): number;
}
