import ValueRange from '../../../java/time/temporal/ValueRange';
import TemporalField from '../../../java/time/temporal/TemporalField';
import TemporalQuery from '../../../java/time/temporal/TemporalQuery';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface TemporalAccessor {
    get(param0: TemporalField): number;
    isSupported(param0: TemporalField): boolean;
    getLong(param0: TemporalField): number;
    query<R>(param0: TemporalQuery<any>): Object;
    range(param0: TemporalField): ValueRange;
}
