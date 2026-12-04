import ExternalStorageStats from '../../../android/app/usage/ExternalStorageStats';
import UserHandle from '../../../android/os/UserHandle';
import StorageStats from '../../../android/app/usage/StorageStats';
import Class from '../../../java/lang/Class';
import UUID from '../../../java/util/UUID';
export default class StorageStatsManager {
    public static class: Class<StorageStatsManager>;
    public constructor();
    public getTotalBytes(param0: UUID): number;
    public getFreeBytes(param0: UUID): number;
    public queryStatsForUid(param0: UUID, param1: number): StorageStats;
    public queryStatsForUser(param0: UUID, param1: UserHandle): StorageStats;
    public queryStatsForPackage(param0: UUID, param1: string, param2: UserHandle): StorageStats;
    public queryExternalStatsForUser(param0: UUID, param1: UserHandle): ExternalStorageStats;
}
