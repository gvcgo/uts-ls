import MidiInputPort from '../../../android/media/midi/MidiInputPort';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import MidiDeviceInfo from '../../../android/media/midi/MidiDeviceInfo';
import MidiOutputPort from '../../../android/media/midi/MidiOutputPort';
import MidiConnection from '../../../android/media/midi/MidiDevice/MidiConnection';
export default class MidiDevice implements Closeable {
    public static class: Class<MidiDevice>;
    public constructor();
    public getInfo(): MidiDeviceInfo;
    public openInputPort(param0: number): MidiInputPort;
    public toString(): string;
    protected finalize(): void;
    public connectPorts(param0: MidiInputPort, param1: number): MidiConnection;
    public close(): void;
    public openOutputPort(param0: number): MidiOutputPort;
}
