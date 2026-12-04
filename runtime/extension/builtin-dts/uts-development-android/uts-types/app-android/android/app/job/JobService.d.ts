import Service from '../../../android/app/Service';
import JobParameters from '../../../android/app/job/JobParameters';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class JobService extends Service {
    public static class: Class<JobService>;
    public static PERMISSION_BIND: string;
    public constructor();
    public onStopJob(param0: JobParameters): boolean;
    public onStartJob(param0: JobParameters): boolean;
    public onBind(param0: Intent): IBinder;
    public jobFinished(param0: JobParameters, param1: boolean): void;
}
