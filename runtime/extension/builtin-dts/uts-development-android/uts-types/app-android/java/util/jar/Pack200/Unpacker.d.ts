import PropertyChangeListener from '../../../../java/beans/PropertyChangeListener';
import Class from '../../../../java/lang/Class';
import JarOutputStream from '../../../../java/util/jar/JarOutputStream';
import File from '../../../../java/io/File';
import SortedMap from '../../../../java/util/SortedMap';
import InputStream from '../../../../java/io/InputStream';
export default interface Unpacker {
    static DEFLATE_HINT: string;
    static FALSE: string;
    static TRUE: string;
    static KEEP: string;
    static PROGRESS: string;
    removePropertyChangeListener(param0: PropertyChangeListener): void;
    unpack(param0: File, param1: JarOutputStream): void;
    properties(): SortedMap<any, any>;
    addPropertyChangeListener(param0: PropertyChangeListener): void;
    unpack(param0: InputStream, param1: JarOutputStream): void;
}
