import LongIterator from '../../kotlin/collections/LongIterator';
import Class from '../../java/lang/Class';
export default class LongProgressionIterator extends LongIterator {
    public static class: Class<LongProgressionIterator>;
    public constructor(param0: number, param1: number, param2: number);
    public hasNext(): boolean;
    public getStep(): number;
    public nextLong(): number;
}
