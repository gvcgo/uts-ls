import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Bundle from '../../../android/os/Bundle';
import Uri from '../../../android/net/Uri';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface PipeDataWriter<T> {
    writeDataToPipe(param0: ParcelFileDescriptor, param1: Uri, param2: string, param3: Bundle, param4: Object): void;
}
