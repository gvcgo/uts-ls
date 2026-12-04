import Buffer from '../../../dc/squareup/okio/Buffer';
import Source from '../../../dc/squareup/okio/Source';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class ForwardingSource implements Source {
    public static class: Class<ForwardingSource>;
    public constructor(param0: Source);
    public toString(): string;
    public delegate(): Source;
    public timeout(): Timeout;
    public close(): void;
    public read(param0: Buffer, param1: number): number;
}
