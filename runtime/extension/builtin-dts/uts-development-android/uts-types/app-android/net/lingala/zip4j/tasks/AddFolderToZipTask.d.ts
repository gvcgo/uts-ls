import AbstractAddFileToZipTask from '../../../../net/lingala/zip4j/tasks/AbstractAddFileToZipTask';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import List from '../../../../java/util/List';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import AddFolderToZipTaskParameters from '../../../../net/lingala/zip4j/tasks/AddFolderToZipTask/AddFolderToZipTaskParameters';
export default class AddFolderToZipTask extends AbstractAddFileToZipTask {
    public static class: Class<AddFolderToZipTask>;
    static AddFolderToZipTaskParameters: typeof AddFolderToZipTaskParameters;
    public constructor(param0: ZipModel, param1: string[], param2: HeaderWriter, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: AddFolderToZipTaskParameters): number;
    protected executeTask(param0: AddFolderToZipTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
}
