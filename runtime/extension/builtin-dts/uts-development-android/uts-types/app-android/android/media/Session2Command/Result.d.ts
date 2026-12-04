import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default class Result {
    public static class: Class<Result>;
    public static RESULT_SUCCESS: number;
    public static RESULT_ERROR_UNKNOWN_ERROR: number;
    public static RESULT_INFO_SKIPPED: number;
    public constructor(param0: number, param1: Bundle);
    public getResultCode(): number;
    public getResultData(): Bundle;
}
