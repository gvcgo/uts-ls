import SyncNotedAppOp from '../../../android/app/SyncNotedAppOp';
import AsyncNotedAppOp from '../../../android/app/AsyncNotedAppOp';
import Class from '../../../java/lang/Class';
export default class OnOpNotedCallback {
    public static class: Class<OnOpNotedCallback>;
    public constructor();
    public onSelfNoted(param0: SyncNotedAppOp): void;
    public onAsyncNoted(param0: AsyncNotedAppOp): void;
    public onNoted(param0: SyncNotedAppOp): void;
}
