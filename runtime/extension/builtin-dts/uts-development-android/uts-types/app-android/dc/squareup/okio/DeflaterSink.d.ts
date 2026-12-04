import Buffer from '../../../dc/squareup/okio/Buffer';
import Sink from '../../../dc/squareup/okio/Sink';
import Class from '../../../java/lang/Class';
import Deflater from '../../../java/util/zip/Deflater';
import Timeout from '../../../dc/squareup/okio/Timeout';
import BufferedSink from '../../../dc/squareup/okio/BufferedSink';
export default class DeflaterSink implements Sink {
    public static class: Class<DeflaterSink>;
    public constructor(param0: Sink, param1: Deflater);
    public constructor(param0: BufferedSink, param1: Deflater);
    public toString(): string;
    public flush(): void;
    public write(param0: Buffer, param1: number): void;
    public finishDeflate(): void;
    public timeout(): Timeout;
    public close(): void;
}
