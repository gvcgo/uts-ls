import * as Swift from 'Swift';

export namespace MLDataTable{
    /**
     * A collection of rows in a data table.
     */
    export class Rows{
        startIndex: Swift.Int
        endIndex: Swift.Int
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}