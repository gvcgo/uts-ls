import PrintWriter from '../../../java/io/PrintWriter';
import Bundle from '../../../android/os/Bundle';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import VoiceInteractionSession from '../../../android/service/voice/VoiceInteractionSession';
import IBinder from '../../../android/os/IBinder';
import Configuration from '../../../android/content/res/Configuration';
import FileDescriptor from '../../../java/io/FileDescriptor';
import Class from '../../../java/lang/Class';
export default class VoiceInteractionSessionService extends Service {
    public static class: Class<VoiceInteractionSessionService>;
    public constructor();
    public onLowMemory(): void;
    public onCreate(): void;
    public onConfigurationChanged(param0: Configuration): void;
    public onTrimMemory(param0: number): void;
    protected dump(param0: FileDescriptor, param1: PrintWriter, param2: string[]): void;
    public onNewSession(param0: Bundle): VoiceInteractionSession;
    public onBind(param0: Intent): IBinder;
}
