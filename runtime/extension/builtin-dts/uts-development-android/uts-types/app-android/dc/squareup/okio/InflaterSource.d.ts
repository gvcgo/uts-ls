import Buffer from '../../../dc/squareup/okio/Buffer';
import Inflater from '../../../java/util/zip/Inflater';
import BufferedSource from '../../../dc/squareup/okio/BufferedSource';
import Source from '../../../dc/squareup/okio/Source';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class InflaterSource implements Source {
    public static class: Class<InflaterSource>;
    public constructor(param0: BufferedSource, param1: Inflater);
    public constructor(param0: Source, param1: Inflater);
    public timeout(): Timeout;
    public close(): void;
    public read(param0: Buffer, param1: number): number;
    public refill(): boolean;
}
