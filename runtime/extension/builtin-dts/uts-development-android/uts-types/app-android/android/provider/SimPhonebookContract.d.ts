import ElementaryFiles from '../../android/provider/SimPhonebookContract/ElementaryFiles';
import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
import SimRecords from '../../android/provider/SimPhonebookContract/SimRecords';
export default class SimPhonebookContract {
    public static class: Class<SimPhonebookContract>;
    public static AUTHORITY: string;
    public static AUTHORITY_URI: Uri;
    static ElementaryFiles: typeof ElementaryFiles;
    static SimRecords: typeof SimRecords;
}
