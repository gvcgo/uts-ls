import Context from '../../../../android/content/Context';
import Executor from '../../../../java/util/concurrent/Executor';
import BitmapDisplayer from '../../../../com/nostra13/dcloudimageloader/core/display/BitmapDisplayer';
import FileNameGenerator from '../../../../com/nostra13/dcloudimageloader/cache/disc/naming/FileNameGenerator';
import MemoryCacheAware from '../../../../com/nostra13/dcloudimageloader/cache/memory/MemoryCacheAware';
import ImageDownloader from '../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader';
import File from '../../../../java/io/File';
import ImageDecoder from '../../../../com/nostra13/dcloudimageloader/core/decode/ImageDecoder';
import Class from '../../../../java/lang/Class';
import ThreadFactory from '../../../../java/util/concurrent/ThreadFactory';
import { QueueProcessingType } from '../../../../com/nostra13/dcloudimageloader/core/assist/QueueProcessingType';
import DiscCacheAware from '../../../../com/nostra13/dcloudimageloader/cache/disc/DiscCacheAware';
export default class DefaultConfigurationFactory {
    public static class: Class<DefaultConfigurationFactory>;
    public constructor();
    public static createDiscCache(param0: Context, param1: FileNameGenerator, param2: number, param3: number): DiscCacheAware;
    public static createMemoryCache(param0: number): MemoryCacheAware;
    public static createBitmapDisplayer(): BitmapDisplayer;
    public static createFileNameGenerator(): FileNameGenerator;
    public static createImageDownloader(param0: Context): ImageDownloader;
    public static createExecutor(param0: number, param1: number, param2: QueueProcessingType): Executor;
    public static createImageDecoder(param0: boolean): ImageDecoder;
    public static createReserveDiscCache(param0: File): DiscCacheAware;
}
