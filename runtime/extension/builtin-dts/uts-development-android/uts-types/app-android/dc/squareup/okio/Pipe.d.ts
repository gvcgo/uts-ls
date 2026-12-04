import Buffer from '../../../dc/squareup/okio/Buffer';
import Sink from '../../../dc/squareup/okio/Sink';
import Source from '../../../dc/squareup/okio/Source';
import Class from '../../../java/lang/Class';
export default class Pipe {
    public static class: Class<Pipe>;
    public sourceClosed: boolean;
    public sinkClosed: boolean;
    public buffer: Buffer;
    public maxBufferSize: number;
    public constructor(param0: number);
    public sink(): Sink;
    public source(): Source;
    public fold(param0: Sink): void;
}
