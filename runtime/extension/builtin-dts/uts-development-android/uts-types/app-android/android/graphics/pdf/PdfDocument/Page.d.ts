import PageInfo from '../../../../android/graphics/pdf/PdfDocument/PageInfo';
import Canvas from '../../../../android/graphics/Canvas';
import Class from '../../../../java/lang/Class';
export default class Page {
    public static class: Class<Page>;
    public getCanvas(): Canvas;
    public getInfo(): PageInfo;
}
