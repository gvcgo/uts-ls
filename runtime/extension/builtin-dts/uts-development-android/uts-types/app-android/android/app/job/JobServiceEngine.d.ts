import Service from '../../../android/app/Service';
import JobParameters from '../../../android/app/job/JobParameters';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class JobServiceEngine {
    public static class: Class<JobServiceEngine>;
    public constructor(param0: Service);
    public onStopJob(param0: JobParameters): boolean;
    public getBinder(): IBinder;
    public onStartJob(param0: JobParameters): boolean;
    public jobFinished(param0: JobParameters, param1: boolean): void;
}
