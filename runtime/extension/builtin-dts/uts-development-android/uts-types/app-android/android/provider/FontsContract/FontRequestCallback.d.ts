import Typeface from '../../../android/graphics/Typeface';
import Class from '../../../java/lang/Class';
export default class FontRequestCallback {
    public static class: Class<FontRequestCallback>;
    public static FAIL_REASON_WRONG_CERTIFICATES: number;
    public static FAIL_REASON_PROVIDER_NOT_FOUND: number;
    public static FAIL_REASON_FONT_UNAVAILABLE: number;
    public static FAIL_REASON_FONT_NOT_FOUND: number;
    public static FAIL_REASON_MALFORMED_QUERY: number;
    public static FAIL_REASON_FONT_LOAD_ERROR: number;
    public constructor();
    public onTypefaceRetrieved(param0: Typeface): void;
    public onTypefaceRequestFailed(param0: number): void;
}
