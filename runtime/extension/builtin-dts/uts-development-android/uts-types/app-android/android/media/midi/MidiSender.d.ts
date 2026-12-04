import Class from '../../../java/lang/Class';
import MidiReceiver from '../../../android/media/midi/MidiReceiver';
export default class MidiSender {
    public static class: Class<MidiSender>;
    public constructor();
    public connect(param0: MidiReceiver): void;
    public onDisconnect(param0: MidiReceiver): void;
    public onConnect(param0: MidiReceiver): void;
    public disconnect(param0: MidiReceiver): void;
}
