import Class from '../../../java/lang/Class';
import DoubleIterator from '../../../kotlin/collections/DoubleIterator';
export default class ArrayDoubleIterator extends DoubleIterator {
    public static class: Class<ArrayDoubleIterator>;
    public constructor(param0: number[]);
    public hasNext(): boolean;
    public nextDouble(): number;
}
