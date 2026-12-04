import FileOutputStream from '../../../java/io/FileOutputStream';
import Class from '../../../java/lang/Class';
import FileInputStream from '../../../java/io/FileInputStream';
import File from '../../../java/io/File';
export default class AtomicFile {
    public static class: Class<AtomicFile>;
    public constructor(param0: File);
    public delete(): void;
    public failWrite(param0: FileOutputStream): void;
    public openRead(): FileInputStream;
    public startWrite(): FileOutputStream;
    public getBaseFile(): File;
    public readFully(): number[];
    public finishWrite(param0: FileOutputStream): void;
}
