import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Lazy from '../kotlin/Lazy';
import Serializable from '../java/io/Serializable';
export default class InitializedLazyImpl<T> implements Lazy, Serializable {
    public static class: Class<InitializedLazyImpl<any>>;
    public constructor(param0: Object);
    public toString(): string;
    public getValue(): Object;
    public isInitialized(): boolean;
}
