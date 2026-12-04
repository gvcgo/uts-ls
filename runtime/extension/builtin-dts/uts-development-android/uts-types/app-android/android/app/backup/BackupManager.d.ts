import RestoreObserver from '../../../android/app/backup/RestoreObserver';
import Context from '../../../android/content/Context';
import UserHandle from '../../../android/os/UserHandle';
import Class from '../../../java/lang/Class';
export default class BackupManager {
    public static class: Class<BackupManager>;
    public constructor(param0: Context);
    public requestRestore(param0: RestoreObserver): number;
    public getUserForAncestralSerialNumber(param0: number): UserHandle;
    public dataChanged(): void;
    public static dataChanged(param0: string): void;
}
