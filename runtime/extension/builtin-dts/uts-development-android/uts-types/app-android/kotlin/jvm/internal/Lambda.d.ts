import Class from '../../../java/lang/Class';
import FunctionBase from '../../../kotlin/jvm/internal/FunctionBase';
import Serializable from '../../../java/io/Serializable';
export default class Lambda<R> implements FunctionBase, Serializable {
    public static class: Class<Lambda<any>>;
    public constructor(param0: number);
    public toString(): string;
    public getArity(): number;
}
