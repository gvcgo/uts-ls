import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
export default interface TemporalAdjuster {
    adjustInto(param0: Temporal): Temporal;
}
