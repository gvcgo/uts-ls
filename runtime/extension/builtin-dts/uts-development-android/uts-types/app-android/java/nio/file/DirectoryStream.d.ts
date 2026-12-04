import Iterator from '../../../java/util/Iterator';
import Closeable from '../../../java/io/Closeable';
import Filter from '../../../java/nio/file/DirectoryStream/Filter';
import Class from '../../../java/lang/Class';
import Iterable from '../../../java/lang/Iterable';
export default interface DirectoryStream<T> extends Closeable, Iterable {
    static Filter: typeof Filter;
    iterator(): Iterator<any>;
}
