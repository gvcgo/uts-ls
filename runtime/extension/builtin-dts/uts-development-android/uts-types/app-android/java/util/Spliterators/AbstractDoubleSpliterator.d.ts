import Class from '../../../java/lang/Class';
import OfDouble from '../../../java/util/Spliterator/OfDouble';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
export default class AbstractDoubleSpliterator implements OfDouble {
    public static class: Class<AbstractDoubleSpliterator>;
    protected constructor(param0: number, param1: number);
    public trySplit(): OfPrimitive<any, any, any>;
    public trySplit(): OfDouble;
    public characteristics(): number;
    public trySplit(): Spliterator<any>;
    public estimateSize(): number;
}
