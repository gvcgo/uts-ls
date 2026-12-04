import AssetFileDescriptor from '../../../../android/content/res/AssetFileDescriptor';
import Class from '../../../../java/lang/Class';
export default interface AssetsProvider {
    loadAssetFd(param0: string, param1: number): AssetFileDescriptor;
}
