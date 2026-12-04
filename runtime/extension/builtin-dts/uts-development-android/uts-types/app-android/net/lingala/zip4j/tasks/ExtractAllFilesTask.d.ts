import ExtractAllFilesTaskParameters from '../../../../net/lingala/zip4j/tasks/ExtractAllFilesTask/ExtractAllFilesTaskParameters';
import Zip4jConfig from '../../../../net/lingala/zip4j/model/Zip4jConfig';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import UnzipParameters from '../../../../net/lingala/zip4j/model/UnzipParameters';
import ZipInputStream from '../../../../net/lingala/zip4j/io/inputstream/ZipInputStream';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import AbstractExtractFileTask from '../../../../net/lingala/zip4j/tasks/AbstractExtractFileTask';
import SplitFileInputStream from '../../../../net/lingala/zip4j/io/inputstream/SplitFileInputStream';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class ExtractAllFilesTask extends AbstractExtractFileTask {
    public static class: Class<ExtractAllFilesTask>;
    static ExtractAllFilesTaskParameters: typeof ExtractAllFilesTaskParameters;
    public constructor(param0: ZipModel, param1: string[], param2: UnzipParameters, param3: AsyncTaskParameters);
    protected executeTask(param0: Object, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: Object): number;
    protected executeTask(param0: ExtractAllFilesTaskParameters, param1: ProgressMonitor): void;
    protected calculateTotalWork(param0: ExtractAllFilesTaskParameters): number;
}
