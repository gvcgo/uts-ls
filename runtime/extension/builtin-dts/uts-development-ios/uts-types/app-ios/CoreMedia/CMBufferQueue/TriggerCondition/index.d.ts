export namespace CMBufferQueue{
    /**
     * An enumeration of trigger conditions.
     */
    export enum TriggerCondition{
        whenDurationBecomesLessThan,
        whenDurationBecomesLessThanOrEqualTo,
        whenDurationBecomesGreaterThan,
        whenDurationBecomesGreaterThanOrEqualTo,
        whenMinPresentationTimeStampChanges,
        whenMaxPresentationTimeStampChanges,
        whenDataBecomesReady,
        whenEndOfDataReached,
        whenReset,
        whenBufferCountBecomesLessThan,
        whenBufferCountBecomesGreaterThan,
    }
}