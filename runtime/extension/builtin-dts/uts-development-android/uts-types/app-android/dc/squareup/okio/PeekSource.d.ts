import Buffer from '../../../dc/squareup/okio/Buffer';
import BufferedSource from '../../../dc/squareup/okio/BufferedSource';
import Class from '../../../java/lang/Class';
import Source from '../../../dc/squareup/okio/Source';
import Segment from '../../../dc/squareup/okio/Segment';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class PeekSource implements Source {
    public static class: Class<PeekSource>;
    public constructor(param0: BufferedSource);
    public timeout(): Timeout;
    public close(): void;
    public read(param0: Buffer, param1: number): number;
}
