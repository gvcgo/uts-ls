import Bundle from '../../android/os/Bundle';
import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import WriteResultCallback from '../../android/print/PrintDocumentAdapter/WriteResultCallback';
import CancellationSignal from '../../android/os/CancellationSignal';
import LayoutResultCallback from '../../android/print/PrintDocumentAdapter/LayoutResultCallback';
import Class from '../../java/lang/Class';
import PageRange from '../../android/print/PageRange';
import PrintAttributes from '../../android/print/PrintAttributes';
export default class PrintDocumentAdapter {
    public static class: Class<PrintDocumentAdapter>;
    public static EXTRA_PRINT_PREVIEW: string;
    static WriteResultCallback: typeof WriteResultCallback;
    static LayoutResultCallback: typeof LayoutResultCallback;
    public constructor();
    public onStart(): void;
    public onFinish(): void;
    public onLayout(param0: PrintAttributes, param1: PrintAttributes, param2: CancellationSignal, param3: LayoutResultCallback, param4: Bundle): void;
    public onWrite(param0: PageRange[], param1: ParcelFileDescriptor, param2: CancellationSignal, param3: WriteResultCallback): void;
}
