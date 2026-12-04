import Class from '../../../java/lang/Class';
import BooleanIterator from '../../../kotlin/collections/BooleanIterator';
export default class ArrayBooleanIterator extends BooleanIterator {
    public static class: Class<ArrayBooleanIterator>;
    public constructor(param0: boolean[]);
    public hasNext(): boolean;
    public nextBoolean(): boolean;
}
