import Iterator from '../../java/util/Iterator';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class ULongProgressionIterator implements Iterator, KMappedMarker {
    public static class: Class<ULongProgressionIterator>;
    public constructor(param0: number, param1: number, param2: number, param3: DefaultConstructorMarker);
    public hasNext(): boolean;
    public next(): Object;
    public remove(): void;
    public next-s-VKNKU(): number;
}
