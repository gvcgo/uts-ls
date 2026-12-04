import Context from '../../android/content/Context';
import List from '../../java/util/List';
import PrintJob from '../../android/printservice/PrintJob';
import Service from '../../android/app/Service';
import PrinterDiscoverySession from '../../android/printservice/PrinterDiscoverySession';
import PrinterId from '../../android/print/PrinterId';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class PrintService extends Service {
    public static class: Class<PrintService>;
    public static EXTRA_CAN_SELECT_PRINTER: string;
    public static SERVICE_INTERFACE: string;
    public static EXTRA_PRINT_DOCUMENT_INFO: string;
    public static EXTRA_PRINT_JOB_INFO: string;
    public static EXTRA_SELECT_PRINTER: string;
    public static SERVICE_META_DATA: string;
    public static EXTRA_PRINTER_INFO: string;
    public constructor();
    public generatePrinterId(param0: string): PrinterId;
    protected onCreatePrinterDiscoverySession(): PrinterDiscoverySession;
    protected attachBaseContext(param0: Context): void;
    public getActivePrintJobs(): List<any>;
    public onBind(param0: Intent): IBinder;
    protected onPrintJobQueued(param0: PrintJob): void;
    protected onConnected(): void;
    protected onDisconnected(): void;
    protected onRequestCancelPrintJob(param0: PrintJob): void;
}
