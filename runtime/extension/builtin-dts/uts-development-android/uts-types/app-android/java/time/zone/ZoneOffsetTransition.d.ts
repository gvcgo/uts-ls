import LocalDateTime from '../../../java/time/LocalDateTime';
import Instant from '../../../java/time/Instant';
import Serializable from '../../../java/io/Serializable';
import Duration from '../../../java/time/Duration';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Comparable from '../../../java/lang/Comparable';
import ZoneOffset from '../../../java/time/ZoneOffset';
export default class ZoneOffsetTransition implements Comparable, Serializable {
    public static class: Class<ZoneOffsetTransition>;
    public constructor();
    public isGap(): boolean;
    public getDateTimeBefore(): LocalDateTime;
    public toString(): string;
    public getDateTimeAfter(): LocalDateTime;
    public getDuration(): Duration;
    public equals(param0: Object): boolean;
    public getOffsetBefore(): ZoneOffset;
    public isOverlap(): boolean;
    public toEpochSecond(): number;
    public compareTo(param0: ZoneOffsetTransition): number;
    public getInstant(): Instant;
    public compareTo(param0: Object): number;
    public isValidOffset(param0: ZoneOffset): boolean;
    public getOffsetAfter(): ZoneOffset;
    public hashCode(): number;
    public static of(param0: LocalDateTime, param1: ZoneOffset, param2: ZoneOffset): ZoneOffsetTransition;
}
