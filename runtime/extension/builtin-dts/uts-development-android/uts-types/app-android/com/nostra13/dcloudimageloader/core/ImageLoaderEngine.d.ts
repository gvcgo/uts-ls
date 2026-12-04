import LoadAndDisplayImageTask from '../../../../com/nostra13/dcloudimageloader/core/LoadAndDisplayImageTask';
import ReentrantLock from '../../../../java/util/concurrent/locks/ReentrantLock';
import Executor from '../../../../java/util/concurrent/Executor';
import AtomicBoolean from '../../../../java/util/concurrent/atomic/AtomicBoolean';
import ImageLoaderConfiguration from '../../../../com/nostra13/dcloudimageloader/core/ImageLoaderConfiguration';
import ProcessAndDisplayImageTask from '../../../../com/nostra13/dcloudimageloader/core/ProcessAndDisplayImageTask';
import Map from '../../../../java/util/Map';
import ImageAware from '../../../../com/nostra13/dcloudimageloader/core/imageaware/ImageAware';
import Class from '../../../../java/lang/Class';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
export default class ImageLoaderEngine {
    public static class: Class<ImageLoaderEngine>;
    public configuration: ImageLoaderConfiguration;
    public constructor(param0: ImageLoaderConfiguration);
    public pause(): void;
    public getPause(): AtomicBoolean;
    public stop(): void;
    public prepareDisplayTaskFor(param0: ImageAware, param1: string): void;
    public denyNetworkDownloads(param0: boolean): void;
    public getLoadingUriForView(param0: ImageAware): string;
    public getLockForUri(param0: string): ReentrantLock;
    public isNetworkDenied(): boolean;
    public submit(param0: LoadAndDisplayImageTask): void;
    public resume(): void;
    public submit(param0: ProcessAndDisplayImageTask): void;
    public cancelDisplayTaskFor(param0: ImageAware): void;
    public handleSlowNetwork(param0: boolean): void;
    public isSlowNetwork(): boolean;
}
