import OfLong from '../../java/util/Spliterator/OfLong';
import OfDouble from '../../java/util/Spliterator/OfDouble';
import OfPrimitive from '../../java/util/Spliterator/OfPrimitive';
import Consumer from '../../java/util/function/Consumer';
import OfInt from '../../java/util/Spliterator/OfInt';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
export default interface Spliterator<T> {
    static ORDERED: number;
    static SORTED: number;
    static CONCURRENT: number;
    static SIZED: number;
    static DISTINCT: number;
    static NONNULL: number;
    static IMMUTABLE: number;
    static SUBSIZED: number;
    static OfLong: typeof OfLong;
    static OfInt: typeof OfInt;
    static OfPrimitive: typeof OfPrimitive;
    static OfDouble: typeof OfDouble;
    tryAdvance(param0: Consumer<any>): boolean;
    getComparator(): Comparator<any>;
    characteristics(): number;
    trySplit(): Spliterator<any>;
    estimateSize(): number;
    hasCharacteristics(param0: number): boolean;
    forEachRemaining(param0: Consumer<any>): void;
    getExactSizeIfKnown(): number;
}
