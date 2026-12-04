import List from '../../../java/util/List';
import TemporalUnit from '../../../java/time/temporal/TemporalUnit';
import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
export default interface TemporalAmount {
    addTo(param0: Temporal): Temporal;
    subtractFrom(param0: Temporal): Temporal;
    getUnits(): List<any>;
    get(param0: TemporalUnit): number;
}
