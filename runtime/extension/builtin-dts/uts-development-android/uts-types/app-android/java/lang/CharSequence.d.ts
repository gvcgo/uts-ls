import IntStream from '../../java/util/stream/IntStream';
import Class from '../../java/lang/Class';
export default interface CharSequence {
    charAt(param0: number): string;
    chars(): IntStream;
    toString(): string;
    subSequence(param0: number, param1: number): CharSequence;
    length(): number;
    codePoints(): IntStream;
}
