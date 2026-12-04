import ByteIterator from '../../../kotlin/collections/ByteIterator';
import Class from '../../../java/lang/Class';
export default class ArrayByteIterator extends ByteIterator {
    public static class: Class<ArrayByteIterator>;
    public constructor(param0: number[]);
    public hasNext(): boolean;
    public nextByte(): number;
}
