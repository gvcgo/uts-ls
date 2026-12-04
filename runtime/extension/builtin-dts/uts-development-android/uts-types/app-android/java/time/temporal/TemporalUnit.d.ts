import Duration from '../../../java/time/Duration';
import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
export default interface TemporalUnit {
    isDurationEstimated(): boolean;
    toString(): string;
    getDuration(): Duration;
    addTo<R>(param0: Temporal, param1: number): Temporal;
    between(param0: Temporal, param1: Temporal): number;
    isDateBased(): boolean;
    isSupportedBy(param0: Temporal): boolean;
    isTimeBased(): boolean;
}
