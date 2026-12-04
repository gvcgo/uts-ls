import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NFCISO15693SystemInfo{
    uniqueIdentifier: Foundation.Data
    dataStorageFormatIdentifier: Swift.Int
    applicationFamilyIdentifier: Swift.Int
    blockSize: Swift.Int
    totalBlocks: Swift.Int
    icReference: Swift.Int
}