import Class from '../../../java/lang/Class';
import InputReader from '../../../android/media/MediaParser/InputReader';
export default interface SeekableInputReader extends InputReader {
    seekToPosition(param0: number): void;
}
