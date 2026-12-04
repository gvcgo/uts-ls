import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class AppSearchResult<e> {
    public static class: Class<AppSearchResult<any>>;
    public static RESULT_UNKNOWN_ERROR: number;
    public static RESULT_INVALID_SCHEMA: number;
    public static RESULT_OUT_OF_SPACE: number;
    public static RESULT_SECURITY_ERROR: number;
    public static RESULT_OK: number;
    public static RESULT_INTERNAL_ERROR: number;
    public static RESULT_NOT_FOUND: number;
    public static RESULT_INVALID_ARGUMENT: number;
    public static RESULT_IO_ERROR: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getErrorMessage(): string;
    public isSuccess(): boolean;
    public getResultValue(): Object;
    public getResultCode(): number;
    public hashCode(): number;
    public static newSuccessfulResult<e>(param0: Object): AppSearchResult<any>;
    public static newFailedResult<e>(param0: number, param1: string): AppSearchResult<any>;
}
