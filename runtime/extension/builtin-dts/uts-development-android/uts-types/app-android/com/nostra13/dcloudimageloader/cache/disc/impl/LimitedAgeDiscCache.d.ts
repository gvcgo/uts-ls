import Map from '../../../../../../java/util/Map';
import FileNameGenerator from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/naming/FileNameGenerator';
import Class from '../../../../../../java/lang/Class';
import BaseDiscCache from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/BaseDiscCache';
import File from '../../../../../../java/io/File';
export default class LimitedAgeDiscCache extends BaseDiscCache {
    public static class: Class<LimitedAgeDiscCache>;
    public constructor(param0: File, param1: number);
    public constructor(param0: File, param1: FileNameGenerator, param2: number);
    public get(param0: string): File;
    public put(param0: string, param1: File): void;
}
