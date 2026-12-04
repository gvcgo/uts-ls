import Class from '../../../java/lang/Class';
import HealthStats from '../../../android/os/health/HealthStats';
export default class SystemHealthManager {
    public static class: Class<SystemHealthManager>;
    public constructor();
    public takeUidSnapshot(param0: number): HealthStats;
    public takeUidSnapshots(param0: number[]): HealthStats[];
    public takeMyUidSnapshot(): HealthStats;
}
