import Class from '../../../java/lang/Class';
import ValueSanitizer from '../../../android/net/UrlQuerySanitizer/ValueSanitizer';
export default class IllegalCharacterValueSanitizer implements ValueSanitizer {
    public static class: Class<IllegalCharacterValueSanitizer>;
    public static ALL_OK: number;
    public static ALL_WHITESPACE_OK: number;
    public static PCT_OK: number;
    public static NON_7_BIT_ASCII_OK: number;
    public static AMP_LEGAL: number;
    public static ALL_BUT_NUL_AND_ANGLE_BRACKETS_LEGAL: number;
    public static DQUOTE_OK: number;
    public static SCRIPT_URL_OK: number;
    public static SQUOTE_OK: number;
    public static ALL_BUT_NUL_LEGAL: number;
    public static AMP_AND_SPACE_LEGAL: number;
    public static URL_AND_SPACE_LEGAL: number;
    public static NUL_OK: number;
    public static SPACE_OK: number;
    public static URL_LEGAL: number;
    public static ALL_BUT_WHITESPACE_LEGAL: number;
    public static SPACE_LEGAL: number;
    public static ALL_ILLEGAL: number;
    public static OTHER_WHITESPACE_OK: number;
    public static GT_OK: number;
    public static AMP_OK: number;
    public static LT_OK: number;
    public constructor(param0: number);
    public sanitize(param0: string): string;
}
