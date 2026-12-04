import Cloneable from '../../java/lang/Cloneable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface CharacterIterator extends Cloneable {
    static DONE: string;
    setIndex(param0: number): string;
    getEndIndex(): number;
    clone(): Object;
    previous(): string;
    getBeginIndex(): number;
    last(): string;
    next(): string;
    current(): string;
    first(): string;
    getIndex(): number;
}
