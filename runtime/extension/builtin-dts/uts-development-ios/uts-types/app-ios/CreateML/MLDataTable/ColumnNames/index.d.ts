import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLDataTable{
    /**
     * A collection of the names of the columns in a data table.
     */
    export class ColumnNames{
        startIndex: Swift.Int
        endIndex: Swift.Int
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}