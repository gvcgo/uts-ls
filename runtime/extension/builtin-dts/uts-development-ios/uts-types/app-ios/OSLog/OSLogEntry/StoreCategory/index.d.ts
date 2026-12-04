export namespace OSLogEntry{
    /**
     * A classification of how the entry was to be stored and rotated at the point when it was created.
     */
    export enum StoreCategory{
        undefined,
        metadata,
        shortTerm,
        longTermAuto,
        longTerm1,
        longTerm3,
        longTerm7,
        longTerm14,
        longTerm30,
    }
}