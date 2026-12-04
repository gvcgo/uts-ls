import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import Zip4jConfig from '../../../../../net/lingala/zip4j/model/Zip4jConfig';
import AbstractZipTaskParameters from '../../../../../net/lingala/zip4j/tasks/AbstractZipTaskParameters';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
export default class AddFolderToZipTaskParameters extends AbstractZipTaskParameters {
    public static class: Class<AddFolderToZipTaskParameters>;
    public constructor(param0: File, param1: ZipParameters, param2: Zip4jConfig);
}
