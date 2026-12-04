import * as Contacts from 'Contacts';

export interface CNChangeHistoryEventVisitor<CNChangeHistoryEventVisitor> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryDropEverythingEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryAddContactEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryUpdateContactEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryDeleteContactEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryAddGroupEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryUpdateGroupEvent): void;
    /**
     * @paramLabel _
     */
    visit<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryDeleteGroupEvent): void;
    /**
     * @paramLabel _
     */
    visitAddMember<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryAddMemberToGroupEvent): void;
    /**
     * @paramLabel _
     */
    visitRemoveMember<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryRemoveMemberFromGroupEvent): void;
    /**
     * @paramLabel _
     */
    visitAddSubgroup<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryAddSubgroupToGroupEvent): void;
    /**
     * @paramLabel _
     */
    visitRemoveSubgroup<CNChangeHistoryEventVisitor>(param1: Contacts.CNChangeHistoryRemoveSubgroupFromGroupEvent): void;
}