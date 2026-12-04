import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import PrintDocumentInfo from '../../android/print/PrintDocumentInfo';
import Class from '../../java/lang/Class';
export default class PrintDocument {
    public static class: Class<PrintDocument>;
    public constructor();
    public getData(): ParcelFileDescriptor;
    public getInfo(): PrintDocumentInfo;
}
