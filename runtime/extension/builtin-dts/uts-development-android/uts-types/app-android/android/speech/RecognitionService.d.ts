import Context from '../../android/content/Context';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import ContextParams from '../../android/content/ContextParams';
import Callback from '../../android/speech/RecognitionService/Callback';
import IBinder from '../../android/os/IBinder';
export default class RecognitionService extends Service {
    public static class: Class<RecognitionService>;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA: string;
    public constructor();
    public onDestroy(): void;
    protected onStopListening(param0: Callback): void;
    public createContext(param0: ContextParams): Context;
    protected onCancel(param0: Callback): void;
    public onBind(param0: Intent): IBinder;
    protected onStartListening(param0: Intent, param1: Callback): void;
}
