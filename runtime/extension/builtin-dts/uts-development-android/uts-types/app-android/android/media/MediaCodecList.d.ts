import MediaFormat from '../../android/media/MediaFormat';
import MediaCodecInfo from '../../android/media/MediaCodecInfo';
import Class from '../../java/lang/Class';
export default class MediaCodecList {
    public static class: Class<MediaCodecList>;
    public static ALL_CODECS: number;
    public static REGULAR_CODECS: number;
    public constructor(param0: number);
    public findDecoderForFormat(param0: MediaFormat): string;
    public getCodecInfos(): MediaCodecInfo[];
    public findEncoderForFormat(param0: MediaFormat): string;
    public static getCodecCount(): number;
    public static getCodecInfoAt(param0: number): MediaCodecInfo;
}
