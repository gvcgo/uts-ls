import Throwable from '../../../../java/lang/Throwable';
import AppSearchResult from '../../../../android/app/appsearch/AppSearchResult';
import Class from '../../../../java/lang/Class';
import Exception from '../../../../java/lang/Exception';
export default class AppSearchException extends Exception {
    public static class: Class<AppSearchException>;
    public constructor(param0: number);
    public constructor(param0: number, param1: string);
    public constructor(param0: number, param1: string, param2: Throwable);
    public getResultCode(): number;
    public toAppSearchResult<T>(): AppSearchResult<any>;
}
