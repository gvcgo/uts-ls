import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
export default class ResultData {
    public static class: Class<ResultData>;
    public static STATUS_USER_AUTHENTICATION_FAILED: number;
    public static STATUS_OK: number;
    public static STATUS_NO_ACCESS_CONTROL_PROFILES: number;
    public static STATUS_READER_AUTHENTICATION_FAILED: number;
    public static STATUS_NOT_IN_REQUEST_MESSAGE: number;
    public static STATUS_NOT_REQUESTED: number;
    public static STATUS_NO_SUCH_ENTRY: number;
    public constructor();
    public getStaticAuthenticationData(): number[];
    public getRetrievedEntryNames(param0: string): Collection<any>;
    public getEntry(param0: string, param1: string): number[];
    public getStatus(param0: string, param1: string): number;
    public getEntryNames(param0: string): Collection<any>;
    public getMessageAuthenticationCode(): number[];
    public getNamespaces(): Collection<any>;
    public getAuthenticatedData(): number[];
}
