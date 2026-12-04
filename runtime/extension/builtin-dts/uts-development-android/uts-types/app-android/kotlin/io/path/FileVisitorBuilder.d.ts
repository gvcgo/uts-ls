import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
export default interface FileVisitorBuilder {
    onPreVisitDirectory(param0: Function2<any>): void;
    onPostVisitDirectory(param0: Function2<any>): void;
    onVisitFile(param0: Function2<any>): void;
    onVisitFileFailed(param0: Function2<any>): void;
}
