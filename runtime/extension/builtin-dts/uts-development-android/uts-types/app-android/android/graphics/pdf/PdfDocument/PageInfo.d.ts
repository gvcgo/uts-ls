import Rect from '../../../../android/graphics/Rect';
import Builder from '../../../../android/graphics/pdf/PdfDocument/PageInfo/Builder';
import Class from '../../../../java/lang/Class';
export default class PageInfo {
    public static class: Class<PageInfo>;
    static Builder: typeof Builder;
    public getPageWidth(): number;
    public getPageNumber(): number;
    public getContentRect(): Rect;
    public getPageHeight(): number;
}
