import PrintWriter from '../../../java/io/PrintWriter';
import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import ComponentName from '../../../android/content/ComponentName';
import Service from '../../../android/app/Service';
import Set from '../../../java/util/Set';
import Intent from '../../../android/content/Intent';
import IBinder from '../../../android/os/IBinder';
import FileDescriptor from '../../../java/io/FileDescriptor';
import Class from '../../../java/lang/Class';
export default class VoiceInteractionService extends Service {
    public static class: Class<VoiceInteractionService>;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA: string;
    public constructor();
    public onLaunchVoiceAssistFromKeyguard(): void;
    public getDisabledShowContext(): number;
    public setDisabledShowContext(param0: number): void;
    public showSession(param0: Bundle, param1: number): void;
    public onBind(param0: Intent): IBinder;
    public setUiHints(param0: Bundle): void;
    public onReady(): void;
    public onShutdown(): void;
    public onGetSupportedVoiceActions(param0: Set<any>): Set<any>;
    protected dump(param0: FileDescriptor, param1: PrintWriter, param2: string[]): void;
    public static isActiveService(param0: Context, param1: ComponentName): boolean;
}
