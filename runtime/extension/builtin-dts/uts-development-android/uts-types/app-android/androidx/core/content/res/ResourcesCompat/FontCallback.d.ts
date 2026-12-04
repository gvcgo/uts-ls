import Typeface from '../../../../../android/graphics/Typeface';
import Handler from '../../../../../android/os/Handler';
import Class from '../../../../../java/lang/Class';
export default class FontCallback {
    public static class: Class<FontCallback>;
    public constructor();
    public onFontRetrievalFailed(param0: number): void;
    public callbackSuccessAsync(param0: Typeface, param1: Handler): void;
    public onFontRetrieved(param0: Typeface): void;
    public callbackFailAsync(param0: number, param1: Handler): void;
    public static getHandler(param0: Handler): Handler;
}
