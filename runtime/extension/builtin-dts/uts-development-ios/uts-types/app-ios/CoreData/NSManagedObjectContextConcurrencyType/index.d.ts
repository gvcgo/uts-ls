/**
 * The concurrency types you can use with a managed object context.
 */
export enum NSManagedObjectContextConcurrencyType{
    confinementConcurrencyType,
    privateQueueConcurrencyType,
    mainQueueConcurrencyType,
}