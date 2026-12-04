import PrintDocumentInfo from '../../../android/print/PrintDocumentInfo';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setContentType(param0: number): Builder;
    public build(): PrintDocumentInfo;
    public setPageCount(param0: number): Builder;
}
