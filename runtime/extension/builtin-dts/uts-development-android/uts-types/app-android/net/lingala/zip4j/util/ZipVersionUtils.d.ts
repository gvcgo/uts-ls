import { VersionNeededToExtract } from '../../../../net/lingala/zip4j/headers/VersionNeededToExtract';
import ZipParameters from '../../../../net/lingala/zip4j/model/ZipParameters';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
export default class ZipVersionUtils {
    public static class: Class<ZipVersionUtils>;
    public constructor();
    public static determineVersionNeededToExtract(param0: ZipParameters): VersionNeededToExtract;
    public static determineVersionMadeBy(param0: ZipParameters, param1: RawIO): number;
}
