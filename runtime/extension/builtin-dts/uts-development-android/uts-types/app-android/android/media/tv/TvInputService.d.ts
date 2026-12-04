import Session from '../../../android/media/tv/TvInputService/Session';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import HardwareSession from '../../../android/media/tv/TvInputService/HardwareSession';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
import RecordingSession from '../../../android/media/tv/TvInputService/RecordingSession';
export default class TvInputService extends Service {
    public static class: Class<TvInputService>;
    public static SERVICE_INTERFACE: string;
    public static PRIORITY_HINT_USE_CASE_TYPE_RECORD: number;
    public static PRIORITY_HINT_USE_CASE_TYPE_LIVE: number;
    public static PRIORITY_HINT_USE_CASE_TYPE_SCAN: number;
    public static PRIORITY_HINT_USE_CASE_TYPE_BACKGROUND: number;
    public static SERVICE_META_DATA: string;
    public static PRIORITY_HINT_USE_CASE_TYPE_PLAYBACK: number;
    static HardwareSession: typeof HardwareSession;
    static RecordingSession: typeof RecordingSession;
    static Session: typeof Session;
    public constructor();
    public onCreateSession(param0: string): Session;
    public onCreateSession(param0: string, param1: string): Session;
    public onBind(param0: Intent): IBinder;
    public onCreateRecordingSession(param0: string, param1: string): RecordingSession;
    public onCreateRecordingSession(param0: string): RecordingSession;
}
