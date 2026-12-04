import Buffer from '../../../dc/squareup/okio/Buffer';
import Sink from '../../../dc/squareup/okio/Sink';
import DeflaterSink from '../../../dc/squareup/okio/DeflaterSink';
import CRC32 from '../../../java/util/zip/CRC32';
import Class from '../../../java/lang/Class';
import Deflater from '../../../java/util/zip/Deflater';
import Timeout from '../../../dc/squareup/okio/Timeout';
import BufferedSink from '../../../dc/squareup/okio/BufferedSink';
export default class GzipSink implements Sink {
    public static class: Class<GzipSink>;
    public constructor(param0: Sink);
    public flush(): void;
    public close(): void;
    public write(param0: Buffer, param1: number): void;
    public deflater(): Deflater;
    public timeout(): Timeout;
}
