import Tag from '../../../android/nfc/Tag';
import Class from '../../../java/lang/Class';
export default interface ReaderCallback {
    onTagDiscovered(param0: Tag): void;
}
