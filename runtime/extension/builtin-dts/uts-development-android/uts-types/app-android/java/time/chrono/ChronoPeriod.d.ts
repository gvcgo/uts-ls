import ChronoLocalDate from '../../../java/time/chrono/ChronoLocalDate';
import TemporalUnit from '../../../java/time/temporal/TemporalUnit';
import Chronology from '../../../java/time/chrono/Chronology';
import List from '../../../java/util/List';
import TemporalAmount from '../../../java/time/temporal/TemporalAmount';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
export default interface ChronoPeriod extends TemporalAmount {
    multipliedBy(param0: number): ChronoPeriod;
    addTo(param0: Temporal): Temporal;
    toString(): string;
    minus(param0: TemporalAmount): ChronoPeriod;
    equals(param0: Object): boolean;
    subtractFrom(param0: Temporal): Temporal;
    normalized(): ChronoPeriod;
    isZero(): boolean;
    getChronology(): Chronology;
    getUnits(): List<any>;
    plus(param0: TemporalAmount): ChronoPeriod;
    isNegative(): boolean;
    negated(): ChronoPeriod;
    get(param0: TemporalUnit): number;
    hashCode(): number;
    static between(param0: ChronoLocalDate, param1: ChronoLocalDate): ChronoPeriod;
}
