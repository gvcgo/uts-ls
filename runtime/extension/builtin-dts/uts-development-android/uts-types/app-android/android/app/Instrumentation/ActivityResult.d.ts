import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class ActivityResult {
    public static class: Class<ActivityResult>;
    public constructor(param0: number, param1: Intent);
    public getResultCode(): number;
    public getResultData(): Intent;
}
