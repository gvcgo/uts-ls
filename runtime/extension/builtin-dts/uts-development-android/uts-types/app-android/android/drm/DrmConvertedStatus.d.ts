import Class from '../../java/lang/Class';
export default class DrmConvertedStatus {
    public static class: Class<DrmConvertedStatus>;
    public statusCode: number;
    public convertedData: number[];
    public offset: number;
    public static STATUS_INPUTDATA_ERROR: number;
    public static STATUS_OK: number;
    public static STATUS_ERROR: number;
    public constructor(param0: number, param1: number[], param2: number);
}
