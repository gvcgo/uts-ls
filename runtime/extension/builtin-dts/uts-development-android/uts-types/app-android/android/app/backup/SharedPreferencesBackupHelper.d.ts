import BackupDataInputStream from '../../../android/app/backup/BackupDataInputStream';
import Context from '../../../android/content/Context';
import BackupDataOutput from '../../../android/app/backup/BackupDataOutput';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import BackupHelper from '../../../android/app/backup/BackupHelper';
import Class from '../../../java/lang/Class';
export default class SharedPreferencesBackupHelper implements BackupHelper {
    public static class: Class<SharedPreferencesBackupHelper>;
    public constructor(param0: Context, param1: string[]);
    public performBackup(param0: ParcelFileDescriptor, param1: BackupDataOutput, param2: ParcelFileDescriptor): void;
    public writeNewStateDescription(param0: ParcelFileDescriptor): void;
    public restoreEntity(param0: BackupDataInputStream): void;
}
