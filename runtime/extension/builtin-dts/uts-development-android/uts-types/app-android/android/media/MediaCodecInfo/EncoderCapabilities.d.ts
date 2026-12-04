import Range from '../../../android/util/Range';
import Class from '../../../java/lang/Class';
export default class EncoderCapabilities {
    public static class: Class<EncoderCapabilities>;
    public static BITRATE_MODE_VBR: number;
    public static BITRATE_MODE_CBR_FD: number;
    public static BITRATE_MODE_CQ: number;
    public static BITRATE_MODE_CBR: number;
    public isBitrateModeSupported(param0: number): boolean;
    public getComplexityRange(): Range<any>;
    public getQualityRange(): Range<any>;
}
