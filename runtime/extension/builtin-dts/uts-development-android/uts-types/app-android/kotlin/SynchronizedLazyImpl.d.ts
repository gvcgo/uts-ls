import DefaultConstructorMarker from '../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Function0 from '../kotlin/jvm/functions/Function0';
import Lazy from '../kotlin/Lazy';
import Serializable from '../java/io/Serializable';
export default class SynchronizedLazyImpl<T> implements Lazy, Serializable {
    public static class: Class<SynchronizedLazyImpl<any>>;
    public constructor(param0: Function0<any>, param1: Object | undefined);
    public constructor(param0: Function0<any>, param1: Object, param2: number, param3: DefaultConstructorMarker);
    public toString(): string;
    public getValue(): Object;
    public isInitialized(): boolean;
}
