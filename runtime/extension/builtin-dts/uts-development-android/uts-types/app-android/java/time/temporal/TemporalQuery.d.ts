import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import TemporalAccessor from '../../../java/time/temporal/TemporalAccessor';
export default interface TemporalQuery<R> {
    queryFrom(param0: TemporalAccessor): Object;
}
