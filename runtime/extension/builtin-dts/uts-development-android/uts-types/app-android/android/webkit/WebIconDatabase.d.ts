import IconListener from '../../android/webkit/WebIconDatabase/IconListener';
import Class from '../../java/lang/Class';
export default class WebIconDatabase {
    public static class: Class<WebIconDatabase>;
    static IconListener: typeof IconListener;
    public constructor();
    public open(param0: string): void;
    public requestIconForPageUrl(param0: string, param1: IconListener): void;
    public removeAllIcons(): void;
    public releaseIconForPageUrl(param0: string): void;
    public close(): void;
    public retainIconForPageUrl(param0: string): void;
    public static getInstance(): WebIconDatabase;
}
