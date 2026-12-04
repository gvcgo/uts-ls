import ConversationStatus from '../../../android/app/people/ConversationStatus';
import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class PeopleManager {
    public static class: Class<PeopleManager>;
    public constructor();
    public addOrUpdateStatus(param0: string, param1: ConversationStatus): void;
    public clearStatuses(param0: string): void;
    public getStatuses(param0: string): List<any>;
    public clearStatus(param0: string, param1: string): void;
}
