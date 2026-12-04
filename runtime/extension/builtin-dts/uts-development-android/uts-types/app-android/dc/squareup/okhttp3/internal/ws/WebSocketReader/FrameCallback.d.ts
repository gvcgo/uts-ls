import ByteString from '../../../../../../dc/squareup/okio/ByteString';
import Class from '../../../../../../java/lang/Class';
export default interface FrameCallback {
    onReadClose(param0: number, param1: string): void;
    onReadMessage(param0: ByteString): void;
    onReadPong(param0: ByteString): void;
    onReadMessage(param0: string): void;
    onReadPing(param0: ByteString): void;
}
