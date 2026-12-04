import OutputStream from '../../../../java/io/OutputStream';
import RandomAccessFile from '../../../../java/io/RandomAccessFile';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import AbstractModifyFileTask from '../../../../net/lingala/zip4j/tasks/AbstractModifyFileTask';
import RenameFilesTaskParameters from '../../../../net/lingala/zip4j/tasks/RenameFilesTask/RenameFilesTaskParameters';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import List from '../../../../java/util/List';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import Map from '../../../../java/util/Map';
import Entry from '../../../../java/util/Map/Entry';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class RenameFilesTask extends AbstractModifyFileTask {
    public static class: Class<RenameFilesTask>;
    static RenameFilesTaskParameters: typeof RenameFilesTaskParameters;
    public constructor(param0: ZipModel, param1: HeaderWriter, param2: RawIO, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: RenameFilesTaskParameters): number;
    protected calculateTotalWork(param0: Object): number;
    protected executeTask(param0: RenameFilesTaskParameters, param1: ProgressMonitor): void;
    protected getTask(): Task;
}
