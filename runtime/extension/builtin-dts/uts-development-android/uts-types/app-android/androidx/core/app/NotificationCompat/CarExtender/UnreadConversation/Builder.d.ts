import RemoteInput from '../../../../../../androidx/core/app/RemoteInput';
import List from '../../../../../../java/util/List';
import UnreadConversation from '../../../../../../androidx/core/app/NotificationCompat/CarExtender/UnreadConversation';
import Class from '../../../../../../java/lang/Class';
import PendingIntent from '../../../../../../android/app/PendingIntent';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public addMessage(param0: string): Builder;
    public setReplyAction(param0: PendingIntent, param1: RemoteInput): Builder;
    public setReadPendingIntent(param0: PendingIntent): Builder;
    public setLatestTimestamp(param0: number): Builder;
    public build(): UnreadConversation;
}
