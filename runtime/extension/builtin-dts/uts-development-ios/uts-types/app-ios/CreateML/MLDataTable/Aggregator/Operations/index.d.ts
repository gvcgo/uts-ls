export namespace MLDataTable{
    export namespace Aggregator{
        /**
         * The operations that an aggregator can perform on a column in a data
 
table.
         */
        export enum Operations{
            min,
            max,
            sum,
            mean,
            stdev,
            count,
            distinctCount,
            variance,
            sequenceMerge,
            randomlySelectOne,
            dictionaryMerge,
            argmin,
            argmax,
        }
    }
}