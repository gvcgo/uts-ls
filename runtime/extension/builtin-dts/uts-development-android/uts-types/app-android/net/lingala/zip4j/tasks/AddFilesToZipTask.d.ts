import AbstractAddFileToZipTask from '../../../../net/lingala/zip4j/tasks/AbstractAddFileToZipTask';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import AddFilesToZipTaskParameters from '../../../../net/lingala/zip4j/tasks/AddFilesToZipTask/AddFilesToZipTaskParameters';
import List from '../../../../java/util/List';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AddFilesToZipTask extends AbstractAddFileToZipTask {
    public static class: Class<AddFilesToZipTask>;
    static AddFilesToZipTaskParameters: typeof AddFilesToZipTaskParameters;
    public constructor(param0: ZipModel, param1: string[], param2: HeaderWriter, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected getTask(): Task;
    protected executeTask(param0: AddFilesToZipTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: AddFilesToZipTaskParameters): number;
}
