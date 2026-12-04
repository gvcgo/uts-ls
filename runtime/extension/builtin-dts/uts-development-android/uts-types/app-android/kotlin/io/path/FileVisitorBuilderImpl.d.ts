import FileVisitor from '../../../java/nio/file/FileVisitor';
import FileVisitorBuilder from '../../../kotlin/io/path/FileVisitorBuilder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default class FileVisitorBuilderImpl implements FileVisitorBuilder {
    public static class: Class<FileVisitorBuilderImpl>;
    public constructor();
    public onVisitFile(param0: Function2<any>): void;
    public build(): FileVisitor<any>;
    public onPreVisitDirectory(param0: Function2<any>): void;
    public onPostVisitDirectory(param0: Function2<any>): void;
    public onVisitFileFailed(param0: Function2<any>): void;
}
