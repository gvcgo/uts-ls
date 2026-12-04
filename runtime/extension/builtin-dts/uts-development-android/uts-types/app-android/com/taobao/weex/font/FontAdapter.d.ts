import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import FontListener from '../../../../com/taobao/weex/font/FontListener';
export default class FontAdapter {
    public static class: Class<FontAdapter>;
    public constructor();
    public onFontLoad(param0: string, param1: string, param2: string): void;
    public removeFontListener(param0: FontListener): void;
    public onAddFontRule(param0: string, param1: string, param2: string): void;
    public addFontListener(param0: FontListener): void;
}
