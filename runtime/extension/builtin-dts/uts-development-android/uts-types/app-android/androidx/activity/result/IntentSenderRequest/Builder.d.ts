import IntentSenderRequest from '../../../../androidx/activity/result/IntentSenderRequest';
import IntentSender from '../../../../android/content/IntentSender';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import PendingIntent from '../../../../android/app/PendingIntent';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: PendingIntent);
    public constructor(param0: IntentSender);
    public setFlags(param0: number, param1: number): Builder;
    public setFillInIntent(param0: Intent): Builder;
    public build(): IntentSenderRequest;
}
