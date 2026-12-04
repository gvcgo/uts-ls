import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
export default interface DropTakeSequence<T> extends Sequence {
    drop(param0: number): Sequence<any>;
    take(param0: number): Sequence<any>;
}
