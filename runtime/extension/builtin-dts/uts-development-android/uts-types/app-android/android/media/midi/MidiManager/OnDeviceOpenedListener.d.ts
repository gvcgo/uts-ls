import MidiDevice from '../../../../android/media/midi/MidiDevice';
import Class from '../../../../java/lang/Class';
export default interface OnDeviceOpenedListener {
    onDeviceOpened(param0: MidiDevice): void;
}
