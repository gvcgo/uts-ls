import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';
import * as Foundation from 'Foundation';

export class CNChangeHistoryFetchRequest extends Contacts.CNFetchRequest{
    startingToken: Foundation.Data
    additionalContactKeyDescriptors: Contacts.CNKeyDescriptor[]
    shouldUnifyResults: Swift.Bool
    mutableObjects: Swift.Bool
    includeGroupChanges: Swift.Bool
    excludedTransactionAuthors: Swift.String[]
    constructor();
}