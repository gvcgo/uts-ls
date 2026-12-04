import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import AbstractModifyFileTask from '../../../../net/lingala/zip4j/tasks/AbstractModifyFileTask';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import List from '../../../../java/util/List';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import RemoveFilesFromZipTaskParameters from '../../../../net/lingala/zip4j/tasks/RemoveFilesFromZipTask/RemoveFilesFromZipTaskParameters';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class RemoveFilesFromZipTask extends AbstractModifyFileTask {
    public static class: Class<RemoveFilesFromZipTask>;
    static RemoveFilesFromZipTaskParameters: typeof RemoveFilesFromZipTaskParameters;
    public constructor(param0: ZipModel, param1: HeaderWriter, param2: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected calculateTotalWork(param0: RemoveFilesFromZipTaskParameters): number;
    protected executeTask(param0: RemoveFilesFromZipTaskParameters, param1: ProgressMonitor): void;
    protected getTask(): Task;
}
