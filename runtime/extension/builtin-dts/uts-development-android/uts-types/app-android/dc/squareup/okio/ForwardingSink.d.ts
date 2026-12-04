import Buffer from '../../../dc/squareup/okio/Buffer';
import Sink from '../../../dc/squareup/okio/Sink';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class ForwardingSink implements Sink {
    public static class: Class<ForwardingSink>;
    public constructor(param0: Sink);
    public toString(): string;
    public flush(): void;
    public write(param0: Buffer, param1: number): void;
    public timeout(): Timeout;
    public close(): void;
    public delegate(): Sink;
}
