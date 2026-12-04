import Buffer from '../../../dc/squareup/okio/Buffer';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default interface Source extends Closeable {
    timeout(): Timeout;
    close(): void;
    read(param0: Buffer, param1: number): number;
}
