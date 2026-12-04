import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import Zip4jConfig from '../../../../../net/lingala/zip4j/model/Zip4jConfig';
import AbstractZipTaskParameters from '../../../../../net/lingala/zip4j/tasks/AbstractZipTaskParameters';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class AddStreamToZipTaskParameters extends AbstractZipTaskParameters {
    public static class: Class<AddStreamToZipTaskParameters>;
    public constructor(param0: InputStream, param1: ZipParameters, param2: Zip4jConfig);
}
