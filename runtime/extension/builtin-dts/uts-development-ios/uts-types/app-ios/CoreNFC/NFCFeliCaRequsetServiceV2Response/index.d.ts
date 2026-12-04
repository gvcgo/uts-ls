import * as Foundation from 'Foundation';
import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';

export class NFCFeliCaRequsetServiceV2Response{
    statusFlag1: Swift.Int
    statusFlag2: Swift.Int
    encryptionIdentifier: CoreNFC.NFCFeliCaEncryptionId
    nodeKeyVersionListAES: Foundation.Data[]
    nodeKeyVersionListDES: Foundation.Data[]
}