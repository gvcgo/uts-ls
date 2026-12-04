import ProcessedData from '../../android/drm/ProcessedData';
import Class from '../../java/lang/Class';
export default class DrmInfoStatus {
    public static class: Class<DrmInfoStatus>;
    public data: ProcessedData;
    public statusCode: number;
    public infoType: number;
    public mimeType: string;
    public static STATUS_OK: number;
    public static STATUS_ERROR: number;
    public constructor(param0: number, param1: number, param2: ProcessedData, param3: string);
}
