import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
import AtomicReference from '../../java/util/concurrent/atomic/AtomicReference';
export default class ConstrainedOnceSequence<T> implements Sequence {
    public static class: Class<ConstrainedOnceSequence<any>>;
    public constructor(param0: Sequence<any>);
    public iterator(): Iterator<any>;
}
