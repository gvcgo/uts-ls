import CodecProfileLevel from '../../android/media/MediaCodecInfo/CodecProfileLevel';
import AudioCapabilities from '../../android/media/MediaCodecInfo/AudioCapabilities';
import CodecCapabilities from '../../android/media/MediaCodecInfo/CodecCapabilities';
import Class from '../../java/lang/Class';
import EncoderCapabilities from '../../android/media/MediaCodecInfo/EncoderCapabilities';
import VideoCapabilities from '../../android/media/MediaCodecInfo/VideoCapabilities';
export default class MediaCodecInfo {
    public static class: Class<MediaCodecInfo>;
    static AudioCapabilities: typeof AudioCapabilities;
    static EncoderCapabilities: typeof EncoderCapabilities;
    static CodecProfileLevel: typeof CodecProfileLevel;
    static CodecCapabilities: typeof CodecCapabilities;
    static VideoCapabilities: typeof VideoCapabilities;
    public constructor();
    public isHardwareAccelerated(): boolean;
    public isVendor(): boolean;
    public isEncoder(): boolean;
    public getName(): string;
    public getCapabilitiesForType(param0: string): CodecCapabilities;
    public getSupportedTypes(): string[];
    public getCanonicalName(): string;
    public isAlias(): boolean;
    public isSoftwareOnly(): boolean;
}
