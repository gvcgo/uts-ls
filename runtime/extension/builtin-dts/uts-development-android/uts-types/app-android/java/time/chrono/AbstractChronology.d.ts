import { ResolverStyle } from '../../../java/time/format/ResolverStyle';
import ChronoLocalDate from '../../../java/time/chrono/ChronoLocalDate';
import Chronology from '../../../java/time/chrono/Chronology';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AbstractChronology implements Chronology {
    public static class: Class<AbstractChronology>;
    protected constructor();
    public compareTo(param0: Chronology): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public compareTo(param0: Object): number;
    public resolveDate(param0: Map<any, any>, param1: ResolverStyle): ChronoLocalDate;
    public hashCode(): number;
}
