import Sink from '../../../dc/squareup/okio/Sink';
import Source from '../../../dc/squareup/okio/Source';
import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class AsyncTimeout extends Timeout {
    public static class: Class<AsyncTimeout>;
    public static head: AsyncTimeout;
    public constructor();
    public enter(): void;
    public sink(param0: Sink): Sink;
    public exit(): boolean;
    protected timedOut(): void;
    public source(param0: Source): Source;
    public exit(param0: IOException): IOException;
    public exit(param0: boolean): void;
    protected newTimeoutException(param0: IOException): IOException;
    public static awaitTimeout(): AsyncTimeout;
}
