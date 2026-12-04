import OutputStream from '../../../java/io/OutputStream';
import PageInfo from '../../../android/graphics/pdf/PdfDocument/PageInfo';
import List from '../../../java/util/List';
import Page from '../../../android/graphics/pdf/PdfDocument/Page';
import Class from '../../../java/lang/Class';
export default class PdfDocument {
    public static class: Class<PdfDocument>;
    static PageInfo: typeof PageInfo;
    static Page: typeof Page;
    public constructor();
    protected finalize(): void;
    public finishPage(param0: Page): void;
    public writeTo(param0: OutputStream): void;
    public startPage(param0: PageInfo): Page;
    public getPages(): List<any>;
    public close(): void;
}
