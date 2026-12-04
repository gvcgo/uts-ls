import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYou from 'SharedWithYou';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class SWCollaborationHighlight extends SharedWithYou.SWHighlight{
    collaborationIdentifier: Swift.String
    title: Swift.String
    creationDate: Foundation.Date
    contentType: UniformTypeIdentifiers.UTType
}