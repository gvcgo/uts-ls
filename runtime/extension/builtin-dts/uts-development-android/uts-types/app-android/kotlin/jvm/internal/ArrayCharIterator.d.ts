import CharIterator from '../../../kotlin/collections/CharIterator';
import Class from '../../../java/lang/Class';
export default class ArrayCharIterator extends CharIterator {
    public static class: Class<ArrayCharIterator>;
    public constructor(param0: string[]);
    public hasNext(): boolean;
    public nextChar(): string;
}
