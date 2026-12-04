import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ParseException from '../../../java/text/ParseException';
export default class StringPrepParseException extends ParseException {
    public static class: Class<StringPrepParseException>;
    public static CHECK_BIDI_ERROR: number;
    public static BUFFER_OVERFLOW_ERROR: number;
    public static ILLEGAL_CHAR_FOUND: number;
    public static STD3_ASCII_RULES_ERROR: number;
    public static ACE_PREFIX_ERROR: number;
    public static DOMAIN_NAME_TOO_LONG_ERROR: number;
    public static UNASSIGNED_ERROR: number;
    public static VERIFICATION_ERROR: number;
    public static ZERO_LENGTH_LABEL: number;
    public static LABEL_TOO_LONG_ERROR: number;
    public static PROHIBITED_ERROR: number;
    public static INVALID_CHAR_FOUND: number;
    public constructor(param0: string, param1: number, param2: string, param3: number, param4: number);
    public constructor(param0: string, param1: number);
    public constructor(param0: string, param1: number, param2: string, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getError(): number;
    public hashCode(): number;
}
