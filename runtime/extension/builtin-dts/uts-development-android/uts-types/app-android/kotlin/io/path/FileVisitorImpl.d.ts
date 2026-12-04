import { FileVisitResult } from '../../../java/nio/file/FileVisitResult';
import IOException from '../../../java/io/IOException';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import BasicFileAttributes from '../../../java/nio/file/attribute/BasicFileAttributes';
import Path from '../../../java/nio/file/Path';
import SimpleFileVisitor from '../../../java/nio/file/SimpleFileVisitor';
export default class FileVisitorImpl extends SimpleFileVisitor {
    public static class: Class<FileVisitorImpl>;
    public constructor(param0: Function2<any> | undefined, param1: Function2<any> | undefined, param2: Function2<any> | undefined, param3: Function2<any> | undefined);
    public visitFile(param0: Path, param1: BasicFileAttributes): FileVisitResult;
    public postVisitDirectory(param0: Path, param1: IOException | undefined): FileVisitResult;
    public visitFileFailed(param0: Object, param1: IOException): FileVisitResult;
    public preVisitDirectory(param0: Object, param1: BasicFileAttributes): FileVisitResult;
    public visitFileFailed(param0: Path, param1: IOException): FileVisitResult;
    public visitFile(param0: Object, param1: BasicFileAttributes): FileVisitResult;
    public preVisitDirectory(param0: Path, param1: BasicFileAttributes): FileVisitResult;
    public postVisitDirectory(param0: Object, param1: IOException): FileVisitResult;
}
