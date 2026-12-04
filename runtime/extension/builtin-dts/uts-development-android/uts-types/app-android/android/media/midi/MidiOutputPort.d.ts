import MidiSender from '../../../android/media/midi/MidiSender';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import MidiReceiver from '../../../android/media/midi/MidiReceiver';
export default class MidiOutputPort extends MidiSender implements Closeable {
    public static class: Class<MidiOutputPort>;
    public constructor();
    public getPortNumber(): number;
    public onDisconnect(param0: MidiReceiver): void;
    public onConnect(param0: MidiReceiver): void;
    protected finalize(): void;
    public close(): void;
}
