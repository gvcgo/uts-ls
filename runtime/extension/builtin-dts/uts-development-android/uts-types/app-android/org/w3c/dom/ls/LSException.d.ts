import Class from '../../../../java/lang/Class';
import RuntimeException from '../../../../java/lang/RuntimeException';
export default class LSException extends RuntimeException {
    public static class: Class<LSException>;
    public code: number;
    public static PARSE_ERR: number;
    public static SERIALIZE_ERR: number;
    public constructor(param0: number, param1: string);
}
