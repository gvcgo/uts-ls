import ByteString from '../../../../../dc/squareup/okio/ByteString';
import Node from '../../../../../dc/squareup/okhttp3/internal/http2/Huffman/Node';
import Class from '../../../../../java/lang/Class';
import BufferedSink from '../../../../../dc/squareup/okio/BufferedSink';
export default class Huffman {
    public static class: Class<Huffman>;
    public encodedLength(param0: ByteString): number;
    public decode(param0: number[]): number[];
    public encode(param0: ByteString, param1: BufferedSink): void;
    public static get(): Huffman;
}
