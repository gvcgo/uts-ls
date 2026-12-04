import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import MidiDeviceStatus from '../../../android/media/midi/MidiDeviceStatus';
import MidiDeviceInfo from '../../../android/media/midi/MidiDeviceInfo';
import MidiReceiver from '../../../android/media/midi/MidiReceiver';
import IBinder from '../../../android/os/IBinder';
export default class MidiDeviceService extends Service {
    public static class: Class<MidiDeviceService>;
    public static SERVICE_INTERFACE: string;
    public constructor();
    public onDeviceStatusChanged(param0: MidiDeviceStatus): void;
    public onGetInputPortReceivers(): MidiReceiver[];
    public getDeviceInfo(): MidiDeviceInfo;
    public onCreate(): void;
    public onClose(): void;
    public getOutputPortReceivers(): MidiReceiver[];
    public onBind(param0: Intent): IBinder;
}
