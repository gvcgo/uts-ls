import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Serializable from '../java/io/Serializable';
export default class Triple<A, B, C> implements Serializable {
    public static class: Class<Triple<any, any, any>>;
    public constructor(param0: Object, param1: Object, param2: Object);
    public toString(): string;
    public copy(param0: Object, param1: Object, param2: Object): Triple<any, any, any>;
    public equals(param0: Object | undefined): boolean;
    public getFirst(): Object;
    public component1(): Object;
    public component2(): Object;
    public getSecond(): Object;
    public getThird(): Object;
    public component3(): Object;
    public hashCode(): number;
}
