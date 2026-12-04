import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Function0 from '../kotlin/jvm/functions/Function0';
import Lazy from '../kotlin/Lazy';
import Serializable from '../java/io/Serializable';
export default class UnsafeLazyImpl<T> implements Lazy, Serializable {
    public static class: Class<UnsafeLazyImpl<any>>;
    public constructor(param0: Function0<any>);
    public toString(): string;
    public getValue(): Object;
    public isInitialized(): boolean;
}
