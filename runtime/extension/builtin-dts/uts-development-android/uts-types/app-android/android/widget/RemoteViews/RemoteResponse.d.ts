import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
export default class RemoteResponse {
    public static class: Class<RemoteResponse>;
    public constructor();
    public addSharedElement(param0: number, param1: string): RemoteResponse;
    public static fromPendingIntent(param0: PendingIntent): RemoteResponse;
    public static fromFillInIntent(param0: Intent): RemoteResponse;
}
