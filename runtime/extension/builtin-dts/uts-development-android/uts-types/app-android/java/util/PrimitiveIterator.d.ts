import OfDouble from '../../java/util/PrimitiveIterator/OfDouble';
import Iterator from '../../java/util/Iterator';
import OfInt from '../../java/util/PrimitiveIterator/OfInt';
import OfLong from '../../java/util/PrimitiveIterator/OfLong';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface PrimitiveIterator<T, S> extends Iterator {
    static OfInt: typeof OfInt;
    static OfLong: typeof OfLong;
    static OfDouble: typeof OfDouble;
    forEachRemaining(param0: Object): void;
}
