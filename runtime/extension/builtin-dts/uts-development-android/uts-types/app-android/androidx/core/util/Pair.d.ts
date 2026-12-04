import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Pair<F, S, F, S> {
    public static class: Class<Pair<any, any, any, any>>;
    public first: Object;
    public second: Object;
    public constructor(param0: Object, param1: Object);
    public toString(): string;
    public equals(param0: Object): boolean;
    public hashCode(): number;
    public static create<A, B>(param0: Object, param1: Object): Pair<any, any, any, any>;
}
