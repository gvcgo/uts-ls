import CoderResult from '../../../../java/nio/charset/CoderResult';
import Charset from '../../../../java/nio/charset/Charset';
import CharBuffer from '../../../../java/nio/CharBuffer';
import Buffer from '../../../../java/nio/Buffer';
import Class from '../../../../java/lang/Class';
import CharsetDecoder from '../../../../java/nio/charset/CharsetDecoder';
import ByteBuffer from '../../../../java/nio/ByteBuffer';
export default class UTF8Decoder extends CharsetDecoder {
    public static class: Class<UTF8Decoder>;
    public constructor();
    protected decodeLoop(param0: ByteBuffer, param1: CharBuffer): CoderResult;
    public static malformedN(param0: ByteBuffer, param1: number): CoderResult;
}
