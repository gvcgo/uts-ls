import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
export default class AbstractSpliterator<T> implements Spliterator {
    public static class: Class<AbstractSpliterator<any>>;
    protected constructor(param0: number, param1: number);
    public characteristics(): number;
    public trySplit(): Spliterator<any>;
    public estimateSize(): number;
}
