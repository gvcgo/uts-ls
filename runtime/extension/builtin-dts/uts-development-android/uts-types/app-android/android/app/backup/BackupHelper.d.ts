import BackupDataInputStream from '../../../android/app/backup/BackupDataInputStream';
import BackupDataOutput from '../../../android/app/backup/BackupDataOutput';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import Class from '../../../java/lang/Class';
export default interface BackupHelper {
    performBackup(param0: ParcelFileDescriptor, param1: BackupDataOutput, param2: ParcelFileDescriptor): void;
    writeNewStateDescription(param0: ParcelFileDescriptor): void;
    restoreEntity(param0: BackupDataInputStream): void;
}
