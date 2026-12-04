/**
 * The action that an operation performs.
 */
export enum NSFileProviderTestingOperationType{
    ingestion,
    lookup,
    creation,
    modification,
    deletion,
    contentFetch,
    childrenEnumeration,
    collisionResolution,
}