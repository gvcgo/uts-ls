import List from '../../../java/util/List';
import JobInfo from '../../../android/app/job/JobInfo';
import Class from '../../../java/lang/Class';
import JobWorkItem from '../../../android/app/job/JobWorkItem';
export default class JobScheduler {
    public static class: Class<JobScheduler>;
    public static RESULT_SUCCESS: number;
    public static RESULT_FAILURE: number;
    public constructor();
    public schedule(param0: JobInfo): number;
    public cancelAll(): void;
    public getPendingJob(param0: number): JobInfo;
    public enqueue(param0: JobInfo, param1: JobWorkItem): number;
    public getAllPendingJobs(): List<any>;
    public cancel(param0: number): void;
}
