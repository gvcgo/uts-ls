import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class Status {
    public static class: Class<Status>;
    public static ERR_CONNECT_FAILED: string;
    public static UNKNOWN_STATUS: string;
    public static ERR_INVALID_REQUEST: string;
    public constructor();
    public static getStatusText(param0: string): string;
}
