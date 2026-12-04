import Iterator from '../../java/util/Iterator';
import DropTakeSequence from '../../kotlin/sequences/DropTakeSequence';
import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
export default class EmptySequence implements Sequence, DropTakeSequence {
    public static class: Class<EmptySequence>;
    public static INSTANCE: EmptySequence;
    public static iterator(): Iterator<any>;
    public static drop(param0: number): Sequence<any>;
    public static take(param0: number): EmptySequence;
    public static take(param0: number): Sequence<any>;
    public static drop(param0: number): EmptySequence;
}
