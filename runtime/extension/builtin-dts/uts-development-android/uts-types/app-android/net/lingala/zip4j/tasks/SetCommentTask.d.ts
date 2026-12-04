import SetCommentTaskTaskParameters from '../../../../net/lingala/zip4j/tasks/SetCommentTask/SetCommentTaskTaskParameters';
import AsyncZipTask from '../../../../net/lingala/zip4j/tasks/AsyncZipTask';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
export default class SetCommentTask extends AsyncZipTask {
    public static class: Class<SetCommentTask>;
    static SetCommentTaskTaskParameters: typeof SetCommentTaskTaskParameters;
    public constructor(param0: ZipModel, param1: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected executeTask(param0: SetCommentTaskTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: SetCommentTaskTaskParameters): number;
    protected getTask(): Task;
}
