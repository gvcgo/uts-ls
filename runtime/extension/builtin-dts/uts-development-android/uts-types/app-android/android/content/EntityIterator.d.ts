import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
export default interface EntityIterator extends Iterator {
    reset(): void;
    close(): void;
}
