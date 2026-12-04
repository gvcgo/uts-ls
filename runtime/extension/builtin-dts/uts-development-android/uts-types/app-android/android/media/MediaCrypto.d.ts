import Class from '../../java/lang/Class';
import UUID from '../../java/util/UUID';
export default class MediaCrypto {
    public static class: Class<MediaCrypto>;
    public constructor(param0: UUID, param1: number[]);
    public requiresSecureDecoderComponent(param0: string): boolean;
    protected finalize(): void;
    public setMediaDrmSession(param0: number[]): void;
    public release(): void;
    public static isCryptoSchemeSupported(param0: UUID): boolean;
}
