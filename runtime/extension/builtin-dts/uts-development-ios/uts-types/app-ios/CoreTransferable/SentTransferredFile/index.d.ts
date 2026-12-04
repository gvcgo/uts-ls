import * as CoreTransferable from 'CoreTransferable';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class SentTransferredFile{
    file: Foundation.URL
    allowAccessingOriginalFile: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel allowAccessingOriginalFile
     */
    constructor(param1: Foundation.URL, allowAccessingOriginalFile: Swift.Bool);
}