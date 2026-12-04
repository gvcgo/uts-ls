import List from '../../../java/util/List';
import ScanSettings from '../../../android/bluetooth/le/ScanSettings';
import ScanCallback from '../../../android/bluetooth/le/ScanCallback';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
export default class BluetoothLeScanner {
    public static class: Class<BluetoothLeScanner>;
    public static EXTRA_ERROR_CODE: string;
    public static EXTRA_CALLBACK_TYPE: string;
    public static EXTRA_LIST_SCAN_RESULT: string;
    public constructor();
    public stopScan(param0: ScanCallback): void;
    public flushPendingScanResults(param0: ScanCallback): void;
    public stopScan(param0: PendingIntent): void;
    public startScan(param0: List<any>, param1: ScanSettings, param2: PendingIntent): number;
    public startScan(param0: List<any>, param1: ScanSettings, param2: ScanCallback): void;
    public startScan(param0: ScanCallback): void;
}
