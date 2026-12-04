import List from '../../../../../java/util/List';
import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import Zip4jConfig from '../../../../../net/lingala/zip4j/model/Zip4jConfig';
import AbstractZipTaskParameters from '../../../../../net/lingala/zip4j/tasks/AbstractZipTaskParameters';
import Class from '../../../../../java/lang/Class';
export default class AddFilesToZipTaskParameters extends AbstractZipTaskParameters {
    public static class: Class<AddFilesToZipTaskParameters>;
    public constructor(param0: List<any>, param1: ZipParameters, param2: Zip4jConfig);
}
