import Zip4jConfig from '../../../../net/lingala/zip4j/model/Zip4jConfig';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import UnzipParameters from '../../../../net/lingala/zip4j/model/UnzipParameters';
import ZipInputStream from '../../../../net/lingala/zip4j/io/inputstream/ZipInputStream';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import ExtractFileTaskParameters from '../../../../net/lingala/zip4j/tasks/ExtractFileTask/ExtractFileTaskParameters';
import AbstractExtractFileTask from '../../../../net/lingala/zip4j/tasks/AbstractExtractFileTask';
import List from '../../../../java/util/List';
import SplitFileInputStream from '../../../../net/lingala/zip4j/io/inputstream/SplitFileInputStream';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class ExtractFileTask extends AbstractExtractFileTask {
    public static class: Class<ExtractFileTask>;
    static ExtractFileTaskParameters: typeof ExtractFileTaskParameters;
    public constructor(param0: ZipModel, param1: string[], param2: UnzipParameters, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected executeTask(param0: ExtractFileTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected calculateTotalWork(param0: ExtractFileTaskParameters): number;
}
