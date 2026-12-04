import Bundle from '../../../android/os/Bundle';
import Account from '../../../android/accounts/Account';
import Class from '../../../java/lang/Class';
import SyncRequest from '../../../android/content/SyncRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setScheduleAsExpeditedJob(param0: boolean): Builder;
    public setManual(param0: boolean): Builder;
    public setRequiresCharging(param0: boolean): Builder;
    public setIgnoreSettings(param0: boolean): Builder;
    public setIgnoreBackoff(param0: boolean): Builder;
    public setExtras(param0: Bundle): Builder;
    public setExpedited(param0: boolean): Builder;
    public setSyncAdapter(param0: Account, param1: string): Builder;
    public setNoRetry(param0: boolean): Builder;
    public setDisallowMetered(param0: boolean): Builder;
    public syncPeriodic(param0: number, param1: number): Builder;
    public syncOnce(): Builder;
    public build(): SyncRequest;
}
