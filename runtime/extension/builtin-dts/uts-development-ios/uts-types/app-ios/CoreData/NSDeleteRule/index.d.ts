/**
 * Constants that determine what happens when you delete a relationship’s owning managed object.
 */
export enum NSDeleteRule{
    noActionDeleteRule,
    nullifyDeleteRule,
    cascadeDeleteRule,
    denyDeleteRule,
}