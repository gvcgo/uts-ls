import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class MediaTimestamp {
    public static class: Class<MediaTimestamp>;
    public static TIMESTAMP_UNKNOWN: MediaTimestamp;
    public constructor(param0: number, param1: number, param2: number);
    public toString(): string;
    public getAnchorSystemNanoTime(): number;
    public getMediaClockRate(): number;
    public equals(param0: Object): boolean;
    public getAnchorMediaTimeUs(): number;
    public getAnchorSytemNanoTime(): number;
}
