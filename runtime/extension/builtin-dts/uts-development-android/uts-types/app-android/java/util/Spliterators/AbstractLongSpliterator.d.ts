import OfLong from '../../../java/util/Spliterator/OfLong';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
export default class AbstractLongSpliterator implements OfLong {
    public static class: Class<AbstractLongSpliterator>;
    protected constructor(param0: number, param1: number);
    public trySplit(): OfPrimitive<any, any, any>;
    public characteristics(): number;
    public trySplit(): OfLong;
    public trySplit(): Spliterator<any>;
    public estimateSize(): number;
}
