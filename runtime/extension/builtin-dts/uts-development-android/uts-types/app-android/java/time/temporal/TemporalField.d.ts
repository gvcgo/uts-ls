import { ResolverStyle } from '../../../java/time/format/ResolverStyle';
import ValueRange from '../../../java/time/temporal/ValueRange';
import Locale from '../../../java/util/Locale';
import TemporalUnit from '../../../java/time/temporal/TemporalUnit';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
import TemporalAccessor from '../../../java/time/temporal/TemporalAccessor';
export default interface TemporalField {
    toString(): string;
    isSupportedBy(param0: TemporalAccessor): boolean;
    rangeRefinedBy(param0: TemporalAccessor): ValueRange;
    getRangeUnit(): TemporalUnit;
    getBaseUnit(): TemporalUnit;
    isDateBased(): boolean;
    getDisplayName(param0: Locale): string;
    range(): ValueRange;
    getFrom(param0: TemporalAccessor): number;
    adjustInto<R>(param0: Temporal, param1: number): Temporal;
    resolve(param0: Map<any, any>, param1: TemporalAccessor, param2: ResolverStyle): TemporalAccessor;
    isTimeBased(): boolean;
}
