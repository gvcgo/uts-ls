import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class DOMException extends RuntimeException {
    public static class: Class<DOMException>;
    public code: number;
    public static SYNTAX_ERR: number;
    public static TYPE_MISMATCH_ERR: number;
    public static INVALID_MODIFICATION_ERR: number;
    public static DOMSTRING_SIZE_ERR: number;
    public static INVALID_STATE_ERR: number;
    public static INVALID_ACCESS_ERR: number;
    public static HIERARCHY_REQUEST_ERR: number;
    public static NO_MODIFICATION_ALLOWED_ERR: number;
    public static INDEX_SIZE_ERR: number;
    public static INVALID_CHARACTER_ERR: number;
    public static NOT_SUPPORTED_ERR: number;
    public static NOT_FOUND_ERR: number;
    public static WRONG_DOCUMENT_ERR: number;
    public static INUSE_ATTRIBUTE_ERR: number;
    public static NAMESPACE_ERR: number;
    public static VALIDATION_ERR: number;
    public static NO_DATA_ALLOWED_ERR: number;
    public constructor(param0: number, param1: string);
}
