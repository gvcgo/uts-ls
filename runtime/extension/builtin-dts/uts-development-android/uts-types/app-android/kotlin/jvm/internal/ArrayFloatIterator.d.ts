import Class from '../../../java/lang/Class';
import FloatIterator from '../../../kotlin/collections/FloatIterator';
export default class ArrayFloatIterator extends FloatIterator {
    public static class: Class<ArrayFloatIterator>;
    public constructor(param0: number[]);
    public hasNext(): boolean;
    public nextFloat(): number;
}
