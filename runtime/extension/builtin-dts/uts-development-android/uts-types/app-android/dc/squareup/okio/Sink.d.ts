import Buffer from '../../../dc/squareup/okio/Buffer';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
import Flushable from '../../../java/io/Flushable';
export default interface Sink extends Closeable, Flushable {
    flush(): void;
    write(param0: Buffer, param1: number): void;
    timeout(): Timeout;
    close(): void;
}
