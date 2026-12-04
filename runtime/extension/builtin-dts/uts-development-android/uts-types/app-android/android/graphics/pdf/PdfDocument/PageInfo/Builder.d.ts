import Rect from '../../../../../android/graphics/Rect';
import PageInfo from '../../../../../android/graphics/pdf/PdfDocument/PageInfo';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number, param1: number, param2: number);
    public create(): PageInfo;
    public setContentRect(param0: Rect): Builder;
}
