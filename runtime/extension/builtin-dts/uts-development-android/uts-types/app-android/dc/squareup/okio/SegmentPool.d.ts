import Class from '../../../java/lang/Class';
import Segment from '../../../dc/squareup/okio/Segment';
export default class SegmentPool {
    public static class: Class<SegmentPool>;
    public static MAX_SIZE: number;
    public static next: Segment;
    public static byteCount: number;
    public static recycle(param0: Segment): void;
    public static take(): Segment;
}
