import Style from '../../../android/app/Notification/Style';
import List from '../../../java/util/List';
import CharSequence from '../../../java/lang/CharSequence';
import Person from '../../../android/app/Person';
import Class from '../../../java/lang/Class';
import Message from '../../../android/app/Notification/MessagingStyle/Message';
export default class MessagingStyle extends Style {
    public static class: Class<MessagingStyle>;
    public static MAXIMUM_RETAINED_MESSAGES: number;
    static Message: typeof Message;
    public constructor(param0: CharSequence);
    public constructor(param0: Person);
    public setConversationTitle(param0: CharSequence): MessagingStyle;
    public isGroupConversation(): boolean;
    public getConversationTitle(): CharSequence;
    public getMessages(): List<any>;
    public getUserDisplayName(): CharSequence;
    public setGroupConversation(param0: boolean): MessagingStyle;
    public getUser(): Person;
    public addMessage(param0: Message): MessagingStyle;
    public getHistoricMessages(): List<any>;
    public addHistoricMessage(param0: Message): MessagingStyle;
    public addMessage(param0: CharSequence, param1: number, param2: Person): MessagingStyle;
    public addMessage(param0: CharSequence, param1: number, param2: CharSequence): MessagingStyle;
}
