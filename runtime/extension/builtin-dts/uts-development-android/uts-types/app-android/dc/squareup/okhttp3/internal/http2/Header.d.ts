import ByteString from '../../../../../dc/squareup/okio/ByteString';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class Header {
    public static class: Class<Header>;
    public hpackSize: number;
    public name: ByteString;
    public value: ByteString;
    public static TARGET_PATH_UTF8: string;
    public static TARGET_AUTHORITY: ByteString;
    public static TARGET_SCHEME_UTF8: string;
    public static TARGET_PATH: ByteString;
    public static PSEUDO_PREFIX: ByteString;
    public static TARGET_METHOD: ByteString;
    public static RESPONSE_STATUS: ByteString;
    public static TARGET_AUTHORITY_UTF8: string;
    public static TARGET_METHOD_UTF8: string;
    public static RESPONSE_STATUS_UTF8: string;
    public static TARGET_SCHEME: ByteString;
    public constructor(param0: ByteString, param1: ByteString);
    public constructor(param0: ByteString, param1: string);
    public constructor(param0: string, param1: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
