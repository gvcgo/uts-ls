/**
 * Statuses that PassKit uses when it adds passes to the pass library.
 */
export enum PKPassLibraryAddPassesStatus{
    didAddPasses,
    shouldReviewPasses,
    didCancelAddPasses,
}