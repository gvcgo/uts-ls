import BackupDataOutput from '../../../android/app/backup/BackupDataOutput';
import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import BackupHelper from '../../../android/app/backup/BackupHelper';
import Class from '../../../java/lang/Class';
import BackupAgent from '../../../android/app/backup/BackupAgent';
import BackupDataInput from '../../../android/app/backup/BackupDataInput';
export default class BackupAgentHelper extends BackupAgent {
    public static class: Class<BackupAgentHelper>;
    public constructor();
    public addHelper(param0: string, param1: BackupHelper): void;
    public onRestore(param0: BackupDataInput, param1: number, param2: ParcelFileDescriptor): void;
    public onRestore(param0: BackupDataInput, param1: number, param2: ParcelFileDescriptor): void;
    public onBackup(param0: ParcelFileDescriptor, param1: BackupDataOutput, param2: ParcelFileDescriptor): void;
}
