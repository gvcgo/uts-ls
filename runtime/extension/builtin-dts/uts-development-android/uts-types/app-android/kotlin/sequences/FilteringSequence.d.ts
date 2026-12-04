import Iterator from '../../java/util/Iterator';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class FilteringSequence<T> implements Sequence {
    public static class: Class<FilteringSequence<any>>;
    public constructor(param0: Sequence<any>, param1: boolean, param2: Function1<any>, param3: number, param4: DefaultConstructorMarker);
    public constructor(param0: Sequence<any>, param1: boolean, param2: Function1<any>);
    public iterator(): Iterator<any>;
}
