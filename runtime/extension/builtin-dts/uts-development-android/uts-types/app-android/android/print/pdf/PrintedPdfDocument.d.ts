import Rect from '../../../android/graphics/Rect';
import Context from '../../../android/content/Context';
import PdfDocument from '../../../android/graphics/pdf/PdfDocument';
import Page from '../../../android/graphics/pdf/PdfDocument/Page';
import Class from '../../../java/lang/Class';
import PrintAttributes from '../../../android/print/PrintAttributes';
export default class PrintedPdfDocument extends PdfDocument {
    public static class: Class<PrintedPdfDocument>;
    public constructor(param0: Context, param1: PrintAttributes);
    public getPageWidth(): number;
    public getPageContentRect(): Rect;
    public getPageHeight(): number;
    public startPage(param0: number): Page;
}
