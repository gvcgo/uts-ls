import BackupDataOutput from '../../../android/app/backup/BackupDataOutput';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import FullBackupDataOutput from '../../../android/app/backup/FullBackupDataOutput';
import Class from '../../../java/lang/Class';
import ContextWrapper from '../../../android/content/ContextWrapper';
import File from '../../../java/io/File';
import BackupDataInput from '../../../android/app/backup/BackupDataInput';
export default class BackupAgent extends ContextWrapper {
    public static class: Class<BackupAgent>;
    public static FLAG_DEVICE_TO_DEVICE_TRANSFER: number;
    public static TYPE_FILE: number;
    public static TYPE_DIRECTORY: number;
    public static FLAG_CLIENT_SIDE_ENCRYPTION_ENABLED: number;
    public constructor();
    public onCreate(): void;
    public onQuotaExceeded(param0: number, param1: number): void;
    public onRestoreFile(param0: ParcelFileDescriptor, param1: number, param2: File, param3: number, param4: number, param5: number): void;
    public onBackup(param0: ParcelFileDescriptor, param1: BackupDataOutput, param2: ParcelFileDescriptor): void;
    public onFullBackup(param0: FullBackupDataOutput): void;
    public onDestroy(): void;
    public onRestoreFinished(): void;
    public fullBackupFile(param0: File, param1: FullBackupDataOutput): void;
    public onRestore(param0: BackupDataInput, param1: number, param2: ParcelFileDescriptor): void;
    public onRestore(param0: BackupDataInput, param1: number, param2: ParcelFileDescriptor): void;
}
