import OfInt from '../../../java/util/Spliterator/OfInt';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
export default class AbstractIntSpliterator implements OfInt {
    public static class: Class<AbstractIntSpliterator>;
    protected constructor(param0: number, param1: number);
    public trySplit(): OfPrimitive<any, any, any>;
    public characteristics(): number;
    public trySplit(): Spliterator<any>;
    public estimateSize(): number;
    public trySplit(): OfInt;
}
