import Class from '../../java/lang/Class';
export default class CameraProfile {
    public static class: Class<CameraProfile>;
    public static QUALITY_HIGH: number;
    public static QUALITY_LOW: number;
    public static QUALITY_MEDIUM: number;
    public constructor();
    public static getJpegEncodingQualityParameter(param0: number, param1: number): number;
    public static getJpegEncodingQualityParameter(param0: number): number;
}
