import { FileVisitResult } from '../../../java/nio/file/FileVisitResult';
import Object from '../../../java/lang/Object';
import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
import BasicFileAttributes from '../../../java/nio/file/attribute/BasicFileAttributes';
export default interface FileVisitor<T> {
    visitFile(param0: Object, param1: BasicFileAttributes): FileVisitResult;
    visitFileFailed(param0: Object, param1: IOException): FileVisitResult;
    postVisitDirectory(param0: Object, param1: IOException): FileVisitResult;
    preVisitDirectory(param0: Object, param1: BasicFileAttributes): FileVisitResult;
}
