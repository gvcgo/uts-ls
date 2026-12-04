import * as HealthKit from 'HealthKit';

export namespace HKAnchoredObjectQueryDescriptor{
    /**
     * A set of results from an anchored object query.
     */
    export class Result<Sample>{
        /**
         * An array containing the matching samples added to the HealthKit store.
         */
        addedSamples: Sample[]
        /**
         * An array of objects deleted from the HealthKit store.
         */
        deletedObjects: HealthKit.HKDeletedObject[]
        /**
         * A value corresponding to the last sample that the anchor query has returned.
         */
        newAnchor: HealthKit.HKQueryAnchor
    }
}