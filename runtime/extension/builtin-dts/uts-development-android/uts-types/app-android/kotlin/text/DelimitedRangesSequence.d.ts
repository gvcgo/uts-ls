import Iterator from '../../java/util/Iterator';
import CharSequence from '../../java/lang/CharSequence';
import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
export default class DelimitedRangesSequence implements Sequence {
    public static class: Class<DelimitedRangesSequence>;
    public constructor(param0: CharSequence, param1: number, param2: number, param3: Function2<any>);
    public iterator(): Iterator<any>;
}
