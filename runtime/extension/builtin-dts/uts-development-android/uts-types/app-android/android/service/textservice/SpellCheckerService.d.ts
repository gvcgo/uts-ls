import Session from '../../../android/service/textservice/SpellCheckerService/Session';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class SpellCheckerService extends Service {
    public static class: Class<SpellCheckerService>;
    public static SERVICE_INTERFACE: string;
    static Session: typeof Session;
    public constructor();
    public createSession(): Session;
    public onBind(param0: Intent): IBinder;
}
