import List from '../../../java/util/List';
import ScanResult from '../../../android/bluetooth/le/ScanResult';
import Class from '../../../java/lang/Class';
export default class ScanCallback {
    public static class: Class<ScanCallback>;
    public static SCAN_FAILED_INTERNAL_ERROR: number;
    public static SCAN_FAILED_ALREADY_STARTED: number;
    public static SCAN_FAILED_FEATURE_UNSUPPORTED: number;
    public static SCAN_FAILED_APPLICATION_REGISTRATION_FAILED: number;
    public constructor();
    public onBatchScanResults(param0: List<any>): void;
    public onScanResult(param0: number, param1: ScanResult): void;
    public onScanFailed(param0: number): void;
}
