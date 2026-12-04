import TemporalField from '../../../java/time/temporal/TemporalField';
import TemporalUnit from '../../../java/time/temporal/TemporalUnit';
import TemporalAmount from '../../../java/time/temporal/TemporalAmount';
import Class from '../../../java/lang/Class';
import TemporalAdjuster from '../../../java/time/temporal/TemporalAdjuster';
import TemporalAccessor from '../../../java/time/temporal/TemporalAccessor';
export default interface Temporal extends TemporalAccessor {
    with(param0: TemporalAdjuster): Temporal;
    with(param0: TemporalField, param1: number): Temporal;
    minus(param0: number, param1: TemporalUnit): Temporal;
    plus(param0: number, param1: TemporalUnit): Temporal;
    minus(param0: TemporalAmount): Temporal;
    isSupported(param0: TemporalUnit): boolean;
    until(param0: Temporal, param1: TemporalUnit): number;
    plus(param0: TemporalAmount): Temporal;
}
