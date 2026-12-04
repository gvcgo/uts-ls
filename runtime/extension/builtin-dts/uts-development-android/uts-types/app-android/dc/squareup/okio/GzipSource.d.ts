import InflaterSource from '../../../dc/squareup/okio/InflaterSource';
import Inflater from '../../../java/util/zip/Inflater';
import BufferedSource from '../../../dc/squareup/okio/BufferedSource';
import Source from '../../../dc/squareup/okio/Source';
import Timeout from '../../../dc/squareup/okio/Timeout';
import Buffer from '../../../dc/squareup/okio/Buffer';
import CRC32 from '../../../java/util/zip/CRC32';
import Class from '../../../java/lang/Class';
export default class GzipSource implements Source {
    public static class: Class<GzipSource>;
    public constructor(param0: Source);
    public close(): void;
    public timeout(): Timeout;
    public read(param0: Buffer, param1: number): number;
}
