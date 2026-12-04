import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class GroupCall implements AutoCloseable {
    public static class: Class<GroupCall>;
    public static REASON_NOT_CONNECTED_TO_HOMECARRIER_LTE: number;
    public static STATE_STALLED: number;
    public static REASON_BY_USER_REQUEST: number;
    public static REASON_LEFT_MBMS_BROADCAST_AREA: number;
    public static REASON_OUT_OF_MEMORY: number;
    public static REASON_NONE: number;
    public static STATE_STOPPED: number;
    public static REASON_FREQUENCY_CONFLICT: number;
    public static STATE_STARTED: number;
    public constructor();
    public updateGroupCall(param0: List<any>, param1: List<any>): void;
    public getTmgi(): number;
    public close(): void;
}
