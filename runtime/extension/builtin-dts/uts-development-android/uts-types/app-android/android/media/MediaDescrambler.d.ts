import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
import ByteBuffer from '../../java/nio/ByteBuffer';
import CryptoInfo from '../../android/media/MediaCodec/CryptoInfo';
import Session from '../../android/media/MediaCas/Session';
export default class MediaDescrambler implements AutoCloseable {
    public static class: Class<MediaDescrambler>;
    public static SCRAMBLE_CONTROL_ODD_KEY: number;
    public static SCRAMBLE_FLAG_PES_HEADER: number;
    public static SCRAMBLE_CONTROL_UNSCRAMBLED: number;
    public static SCRAMBLE_CONTROL_EVEN_KEY: number;
    public static SCRAMBLE_CONTROL_RESERVED: number;
    public constructor(param0: number);
    public requiresSecureDecoderComponent(param0: string): boolean;
    protected finalize(): void;
    public setMediaCasSession(param0: Session): void;
    public descramble(param0: ByteBuffer, param1: ByteBuffer, param2: CryptoInfo): number;
    public close(): void;
}
