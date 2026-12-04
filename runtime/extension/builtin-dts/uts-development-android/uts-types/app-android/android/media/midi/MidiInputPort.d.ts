import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import MidiReceiver from '../../../android/media/midi/MidiReceiver';
export default class MidiInputPort extends MidiReceiver implements Closeable {
    public static class: Class<MidiInputPort>;
    public constructor();
    public getPortNumber(): number;
    public onSend(param0: number[], param1: number, param2: number, param3: number): void;
    protected finalize(): void;
    public close(): void;
    public onFlush(): void;
}
