import ByteString from '../../../../../dc/squareup/okio/ByteString';
import RandomAccessFile from '../../../../../java/io/RandomAccessFile';
import Source from '../../../../../dc/squareup/okio/Source';
import File from '../../../../../java/io/File';
import Buffer from '../../../../../dc/squareup/okio/Buffer';
import Thread from '../../../../../java/lang/Thread';
import Class from '../../../../../java/lang/Class';
export default class Relay {
    public static class: Class<Relay>;
    public upstreamBuffer: Buffer;
    public sourceCount: number;
    public upstreamReader: Thread;
    public bufferMaxSize: number;
    public file: RandomAccessFile;
    public buffer: Buffer;
    public upstreamPos: number;
    public upstream: Source;
    public complete: boolean;
    public static PREFIX_DIRTY: ByteString;
    public static PREFIX_CLEAN: ByteString;
    public isClosed(): boolean;
    public metadata(): ByteString;
    public newSource(): Source;
    public commit(param0: number): void;
    public static read(param0: File): Relay;
    public static edit(param0: File, param1: Source, param2: ByteString, param3: number): Relay;
}
