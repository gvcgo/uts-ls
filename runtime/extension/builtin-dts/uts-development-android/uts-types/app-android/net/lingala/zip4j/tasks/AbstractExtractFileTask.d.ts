import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import UnzipParameters from '../../../../net/lingala/zip4j/model/UnzipParameters';
import ZipInputStream from '../../../../net/lingala/zip4j/io/inputstream/ZipInputStream';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import File from '../../../../java/io/File';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import AsyncZipTask from '../../../../net/lingala/zip4j/tasks/AsyncZipTask';
import Class from '../../../../java/lang/Class';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class AbstractExtractFileTask<T> extends AsyncZipTask {
    public static class: Class<AbstractExtractFileTask<any>>;
    public constructor(param0: ZipModel, param1: UnzipParameters, param2: AsyncTaskParameters);
    public getZipModel(): ZipModel;
    protected extractFile(param0: ZipInputStream, param1: FileHeader, param2: string, param3: string, param4: ProgressMonitor, param5: number[]): void;
    protected getTask(): Task;
}
