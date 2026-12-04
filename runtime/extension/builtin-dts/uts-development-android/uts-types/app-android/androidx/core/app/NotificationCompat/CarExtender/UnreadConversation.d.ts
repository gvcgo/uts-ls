import RemoteInput from '../../../../../androidx/core/app/RemoteInput';
import Builder from '../../../../../androidx/core/app/NotificationCompat/CarExtender/UnreadConversation/Builder';
import Class from '../../../../../java/lang/Class';
import PendingIntent from '../../../../../android/app/PendingIntent';
export default class UnreadConversation {
    public static class: Class<UnreadConversation>;
    static Builder: typeof Builder;
    public constructor(param0: string[], param1: RemoteInput, param2: PendingIntent, param3: PendingIntent, param4: string[], param5: number);
    public getRemoteInput(): RemoteInput;
    public getReplyPendingIntent(): PendingIntent;
    public getParticipant(): string;
    public getLatestTimestamp(): number;
    public getReadPendingIntent(): PendingIntent;
    public getMessages(): string[];
    public getParticipants(): string[];
}
