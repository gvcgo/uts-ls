import Buffer from '../../../../../dc/squareup/okio/Buffer';
import Sink from '../../../../../dc/squareup/okio/Sink';
import IOException from '../../../../../java/io/IOException';
import Class from '../../../../../java/lang/Class';
import ForwardingSink from '../../../../../dc/squareup/okio/ForwardingSink';
export default class FaultHidingSink extends ForwardingSink {
    public static class: Class<FaultHidingSink>;
    public constructor(param0: Sink);
    public flush(): void;
    public write(param0: Buffer, param1: number): void;
    public close(): void;
    protected onException(param0: IOException): void;
}
