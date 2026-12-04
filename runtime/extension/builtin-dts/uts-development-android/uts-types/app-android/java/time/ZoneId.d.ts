import { TextStyle } from '../../java/time/format/TextStyle';
import Set from '../../java/util/Set';
import TemporalAccessor from '../../java/time/temporal/TemporalAccessor';
import Serializable from '../../java/io/Serializable';
import ZoneRules from '../../java/time/zone/ZoneRules';
import Locale from '../../java/util/Locale';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ZoneOffset from '../../java/time/ZoneOffset';
export default class ZoneId implements Serializable {
    public static class: Class<ZoneId>;
    public static SHORT_IDS: Map<any, any>;
    public constructor();
    public getId(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDisplayName(param0: TextStyle, param1: Locale): string;
    public normalized(): ZoneId;
    public getRules(): ZoneRules;
    public hashCode(): number;
    public static of(param0: string): ZoneId;
    public static getAvailableZoneIds(): Set<any>;
    public static systemDefault(): ZoneId;
    public static ofOffset(param0: string, param1: ZoneOffset): ZoneId;
    public static of(param0: string, param1: Map<any, any>): ZoneId;
    public static from(param0: TemporalAccessor): ZoneId;
}
