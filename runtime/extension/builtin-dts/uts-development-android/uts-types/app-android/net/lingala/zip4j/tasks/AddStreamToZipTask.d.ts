import AbstractAddFileToZipTask from '../../../../net/lingala/zip4j/tasks/AbstractAddFileToZipTask';
import Zip4jConfig from '../../../../net/lingala/zip4j/model/Zip4jConfig';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import AddStreamToZipTaskParameters from '../../../../net/lingala/zip4j/tasks/AddStreamToZipTask/AddStreamToZipTaskParameters';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AddStreamToZipTask extends AbstractAddFileToZipTask {
    public static class: Class<AddStreamToZipTask>;
    static AddStreamToZipTaskParameters: typeof AddStreamToZipTaskParameters;
    public constructor(param0: ZipModel, param1: string[], param2: HeaderWriter, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected executeTask(param0: AddStreamToZipTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: AddStreamToZipTaskParameters): number;
}
