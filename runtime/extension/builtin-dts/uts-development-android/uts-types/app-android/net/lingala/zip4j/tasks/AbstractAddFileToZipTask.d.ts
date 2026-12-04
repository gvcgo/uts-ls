import ZipParameters from '../../../../net/lingala/zip4j/model/ZipParameters';
import Zip4jConfig from '../../../../net/lingala/zip4j/model/Zip4jConfig';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import File from '../../../../java/io/File';
import { Task } from '../../../../net/lingala/zip4j/progress/ProgressMonitor/Task';
import List from '../../../../java/util/List';
import AsyncZipTask from '../../../../net/lingala/zip4j/tasks/AsyncZipTask';
import SplitOutputStream from '../../../../net/lingala/zip4j/io/outputstream/SplitOutputStream';
import HeaderWriter from '../../../../net/lingala/zip4j/headers/HeaderWriter';
import Class from '../../../../java/lang/Class';
import ZipOutputStream from '../../../../net/lingala/zip4j/io/outputstream/ZipOutputStream';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class AbstractAddFileToZipTask<T> extends AsyncZipTask {
    public static class: Class<AbstractAddFileToZipTask<any>>;
    public constructor(param0: ZipModel, param1: string[], param2: HeaderWriter, param3: AsyncTaskParameters);
    public updateLocalFileHeader(param0: FileHeader, param1: SplitOutputStream): void;
    public initializeOutputStream(param0: SplitOutputStream, param1: Zip4jConfig): ZipOutputStream;
    protected getZipModel(): ZipModel;
    public removeFile(param0: FileHeader, param1: ProgressMonitor, param2: Zip4jConfig): void;
    public calculateWorkForFiles(param0: List<any>, param1: ZipParameters): number;
    public verifyZipParameters(param0: ZipParameters): void;
    protected getTask(): Task;
    public addFilesToZip(param0: List<any>, param1: ProgressMonitor, param2: ZipParameters, param3: Zip4jConfig): void;
}
