import { FileVisitResult } from '../../../java/nio/file/FileVisitResult';
import FileVisitor from '../../../java/nio/file/FileVisitor';
import Object from '../../../java/lang/Object';
import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
import BasicFileAttributes from '../../../java/nio/file/attribute/BasicFileAttributes';
export default class SimpleFileVisitor<T> implements FileVisitor {
    public static class: Class<SimpleFileVisitor<any>>;
    protected constructor();
    public visitFile(param0: Object, param1: BasicFileAttributes): FileVisitResult;
    public visitFileFailed(param0: Object, param1: IOException): FileVisitResult;
    public postVisitDirectory(param0: Object, param1: IOException): FileVisitResult;
    public preVisitDirectory(param0: Object, param1: BasicFileAttributes): FileVisitResult;
}
