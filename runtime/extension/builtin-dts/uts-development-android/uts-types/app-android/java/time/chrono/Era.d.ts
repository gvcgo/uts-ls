import { TextStyle } from '../../../java/time/format/TextStyle';
import TemporalField from '../../../java/time/temporal/TemporalField';
import TemporalQuery from '../../../java/time/temporal/TemporalQuery';
import TemporalAccessor from '../../../java/time/temporal/TemporalAccessor';
import ValueRange from '../../../java/time/temporal/ValueRange';
import Locale from '../../../java/util/Locale';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Temporal from '../../../java/time/temporal/Temporal';
import TemporalAdjuster from '../../../java/time/temporal/TemporalAdjuster';
export default interface Era extends TemporalAccessor, TemporalAdjuster {
    getValue(): number;
    get(param0: TemporalField): number;
    isSupported(param0: TemporalField): boolean;
    adjustInto(param0: Temporal): Temporal;
    getDisplayName(param0: TextStyle, param1: Locale): string;
    getLong(param0: TemporalField): number;
    query<R>(param0: TemporalQuery<any>): Object;
    range(param0: TemporalField): ValueRange;
}
