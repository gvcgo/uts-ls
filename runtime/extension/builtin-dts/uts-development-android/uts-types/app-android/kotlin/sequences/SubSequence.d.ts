import Iterator from '../../java/util/Iterator';
import DropTakeSequence from '../../kotlin/sequences/DropTakeSequence';
import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
export default class SubSequence<T> implements Sequence, DropTakeSequence {
    public static class: Class<SubSequence<any>>;
    public constructor(param0: Sequence<any>, param1: number, param2: number);
    public iterator(): Iterator<any>;
    public drop(param0: number): Sequence<any>;
    public take(param0: number): Sequence<any>;
}
