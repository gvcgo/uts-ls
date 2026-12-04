import PathNode from '../../../kotlin/io/path/PathNode';
import { FileVisitResult } from '../../../java/nio/file/FileVisitResult';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import BasicFileAttributes from '../../../java/nio/file/attribute/BasicFileAttributes';
import Path from '../../../java/nio/file/Path';
import ArrayDeque from '../../../kotlin/collections/ArrayDeque';
import SimpleFileVisitor from '../../../java/nio/file/SimpleFileVisitor';
export default class DirectoryEntriesReader extends SimpleFileVisitor {
    public static class: Class<DirectoryEntriesReader>;
    public constructor(param0: boolean);
    public visitFile(param0: Object, param1: BasicFileAttributes): FileVisitResult;
    public visitFile(param0: Path, param1: BasicFileAttributes): FileVisitResult;
    public readEntries(param0: PathNode): List<any>;
    public getFollowLinks(): boolean;
    public preVisitDirectory(param0: Path, param1: BasicFileAttributes): FileVisitResult;
    public preVisitDirectory(param0: Object, param1: BasicFileAttributes): FileVisitResult;
}
