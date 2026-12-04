import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Page from '../../../android/graphics/pdf/PdfRenderer/Page';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class PdfRenderer implements AutoCloseable {
    public static class: Class<PdfRenderer>;
    public constructor(param0: ParcelFileDescriptor);
    public openPage(param0: number): Page;
    public getPageCount(): number;
    protected finalize(): void;
    public close(): void;
    public shouldScaleForPrinting(): boolean;
}
