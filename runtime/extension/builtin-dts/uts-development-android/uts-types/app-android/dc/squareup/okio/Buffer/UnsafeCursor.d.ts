import Buffer from '../../../../dc/squareup/okio/Buffer';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
import Segment from '../../../../dc/squareup/okio/Segment';
export default class UnsafeCursor implements Closeable {
    public static class: Class<UnsafeCursor>;
    public offset: number;
    public buffer: Buffer;
    public data: number[];
    public readWrite: boolean;
    public start: number;
    public end: number;
    public constructor();
    public close(): void;
    public resizeBuffer(param0: number): number;
    public expandBuffer(param0: number): number;
    public seek(param0: number): number;
    public next(): number;
}
