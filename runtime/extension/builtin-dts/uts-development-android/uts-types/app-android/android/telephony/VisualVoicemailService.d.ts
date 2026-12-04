import PhoneAccountHandle from '../../android/telecom/PhoneAccountHandle';
import VisualVoicemailSms from '../../android/telephony/VisualVoicemailSms';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import VisualVoicemailTask from '../../android/telephony/VisualVoicemailService/VisualVoicemailTask';
import IBinder from '../../android/os/IBinder';
export default class VisualVoicemailService extends Service {
    public static class: Class<VisualVoicemailService>;
    public static SERVICE_INTERFACE: string;
    static VisualVoicemailTask: typeof VisualVoicemailTask;
    public constructor();
    public onCellServiceConnected(param0: VisualVoicemailTask, param1: PhoneAccountHandle): void;
    public onSmsReceived(param0: VisualVoicemailTask, param1: VisualVoicemailSms): void;
    public onStopped(param0: VisualVoicemailTask): void;
    public onSimRemoved(param0: VisualVoicemailTask, param1: PhoneAccountHandle): void;
    public onBind(param0: Intent): IBinder;
}
