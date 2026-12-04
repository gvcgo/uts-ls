import OutputStream from '../../../../java/io/OutputStream';
import RandomAccessFile from '../../../../java/io/RandomAccessFile';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import MergeSplitZipFileTaskParameters from '../../../../net/lingala/zip4j/tasks/MergeSplitZipFileTask/MergeSplitZipFileTaskParameters';
import File from '../../../../java/io/File';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import List from '../../../../java/util/List';
import AsyncZipTask from '../../../../net/lingala/zip4j/tasks/AsyncZipTask';
import Charset from '../../../../java/nio/charset/Charset';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
export default class MergeSplitZipFileTask extends AsyncZipTask {
    public static class: Class<MergeSplitZipFileTask>;
    static MergeSplitZipFileTaskParameters: typeof MergeSplitZipFileTaskParameters;
    public constructor(param0: ZipModel, param1: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected calculateTotalWork(param0: MergeSplitZipFileTaskParameters): number;
    protected getTask(): Task;
    protected executeTask(param0: MergeSplitZipFileTaskParameters, param1: ProgressMonitor): void;
}
