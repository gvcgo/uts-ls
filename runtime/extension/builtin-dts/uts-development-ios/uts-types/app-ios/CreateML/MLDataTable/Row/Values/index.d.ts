import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLDataTable{
    export namespace Row{
        export class Values{
            startIndex: Swift.Int
            endIndex: Swift.Int
            description: Swift.String
            debugDescription: Swift.String
            playgroundDescription: any
        }
    }
}