import Character from '../../java/lang/Character';
import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default class CharIterator implements Iterator, KMappedMarker {
    public static class: Class<CharIterator>;
    public constructor();
    public next(): Object;
    public remove(): void;
    public nextChar(): string;
    public next(): Character;
}
