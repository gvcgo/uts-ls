import Sink from '../../../../../dc/squareup/okio/Sink';
import Source from '../../../../../dc/squareup/okio/Source';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
export default interface FileSystem {
    static SYSTEM: FileSystem;
    sink(param0: File): Sink;
    rename(param0: File, param1: File): void;
    appendingSink(param0: File): Sink;
    size(param0: File): number;
    source(param0: File): Source;
    exists(param0: File): boolean;
    deleteContents(param0: File): void;
    delete(param0: File): void;
}
