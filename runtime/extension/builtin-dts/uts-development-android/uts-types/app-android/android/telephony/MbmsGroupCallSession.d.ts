import Context from '../../android/content/Context';
import Executor from '../../java/util/concurrent/Executor';
import AutoCloseable from '../../java/lang/AutoCloseable';
import List from '../../java/util/List';
import MbmsGroupCallSessionCallback from '../../android/telephony/mbms/MbmsGroupCallSessionCallback';
import GroupCall from '../../android/telephony/mbms/GroupCall';
import Class from '../../java/lang/Class';
import GroupCallCallback from '../../android/telephony/mbms/GroupCallCallback';
export default class MbmsGroupCallSession implements AutoCloseable {
    public static class: Class<MbmsGroupCallSession>;
    public close(): void;
    public startGroupCall(param0: number, param1: List<any>, param2: List<any>, param3: Executor, param4: GroupCallCallback): GroupCall;
    public static create(param0: Context, param1: Executor, param2: MbmsGroupCallSessionCallback): MbmsGroupCallSession;
    public static create(param0: Context, param1: number, param2: Executor, param3: MbmsGroupCallSessionCallback): MbmsGroupCallSession;
}
