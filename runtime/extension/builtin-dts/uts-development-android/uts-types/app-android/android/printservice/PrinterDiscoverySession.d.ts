import List from '../../java/util/List';
import CustomPrinterIconCallback from '../../android/printservice/CustomPrinterIconCallback';
import CancellationSignal from '../../android/os/CancellationSignal';
import PrinterId from '../../android/print/PrinterId';
import Class from '../../java/lang/Class';
export default class PrinterDiscoverySession {
    public static class: Class<PrinterDiscoverySession>;
    public constructor();
    public onValidatePrinters(param0: List<any>): void;
    public getPrinters(): List<any>;
    public onStartPrinterDiscovery(param0: List<any>): void;
    public isPrinterDiscoveryStarted(): boolean;
    public onStopPrinterDiscovery(): void;
    public onDestroy(): void;
    public removePrinters(param0: List<any>): void;
    public addPrinters(param0: List<any>): void;
    public onStopPrinterStateTracking(param0: PrinterId): void;
    public onRequestCustomPrinterIcon(param0: PrinterId, param1: CancellationSignal, param2: CustomPrinterIconCallback): void;
    public onStartPrinterStateTracking(param0: PrinterId): void;
    public getTrackedPrinters(): List<any>;
    public isDestroyed(): boolean;
}
