import Tag from '../../../android/nfc/Tag';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default interface TagTechnology extends Closeable {
    isConnected(): boolean;
    getTag(): Tag;
    close(): void;
    connect(): void;
}
