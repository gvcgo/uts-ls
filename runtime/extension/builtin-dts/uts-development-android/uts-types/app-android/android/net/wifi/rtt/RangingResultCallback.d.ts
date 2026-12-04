import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
export default class RangingResultCallback {
    public static class: Class<RangingResultCallback>;
    public static STATUS_CODE_FAIL: number;
    public static STATUS_CODE_FAIL_RTT_NOT_AVAILABLE: number;
    public constructor();
    public onRangingResults(param0: List<any>): void;
    public onRangingFailure(param0: number): void;
}
