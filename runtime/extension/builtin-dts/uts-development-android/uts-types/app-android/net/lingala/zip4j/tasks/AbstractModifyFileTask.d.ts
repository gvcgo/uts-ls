import OutputStream from '../../../../java/io/OutputStream';
import RandomAccessFile from '../../../../java/io/RandomAccessFile';
import ProgressMonitor from '../../../../net/lingala/zip4j/progress/ProgressMonitor';
import AsyncTaskParameters from '../../../../net/lingala/zip4j/tasks/AsyncZipTask/AsyncTaskParameters';
import File from '../../../../java/io/File';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import List from '../../../../java/util/List';
import AsyncZipTask from '../../../../net/lingala/zip4j/tasks/AsyncZipTask';
import Class from '../../../../java/lang/Class';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class AbstractModifyFileTask<T> extends AsyncZipTask {
    public static class: Class<AbstractModifyFileTask<any>>;
    public constructor(param0: AsyncTaskParameters);
    public getTemporaryFile(param0: string): File;
    public copyFile(param0: RandomAccessFile, param1: OutputStream, param2: number, param3: number, param4: ProgressMonitor, param5: number): number;
    public updateOffsetsForAllSubsequentFileHeaders(param0: List<any>, param1: ZipModel, param2: FileHeader, param3: number): void;
    public getOffsetOfNextEntry(param0: List<any>, param1: FileHeader, param2: ZipModel): number;
    public cleanupFile(param0: boolean, param1: File, param2: File): void;
    public cloneAndSortFileHeadersByOffset(param0: List<any>): List<any>;
}
