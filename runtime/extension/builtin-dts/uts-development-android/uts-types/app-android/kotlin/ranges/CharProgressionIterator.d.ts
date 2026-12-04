import CharIterator from '../../kotlin/collections/CharIterator';
import Class from '../../java/lang/Class';
export default class CharProgressionIterator extends CharIterator {
    public static class: Class<CharProgressionIterator>;
    public constructor(param0: string, param1: string, param2: number);
    public getStep(): number;
    public hasNext(): boolean;
    public nextChar(): string;
}
