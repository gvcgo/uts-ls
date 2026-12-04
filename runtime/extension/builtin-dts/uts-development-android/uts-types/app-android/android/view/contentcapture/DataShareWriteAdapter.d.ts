import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Class from '../../../java/lang/Class';
export default interface DataShareWriteAdapter {
    onRejected(): void;
    onError(param0: number): void;
    onWrite(param0: ParcelFileDescriptor): void;
}
