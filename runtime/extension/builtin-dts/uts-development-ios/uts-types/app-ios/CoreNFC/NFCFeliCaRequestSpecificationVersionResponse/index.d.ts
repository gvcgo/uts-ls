import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class NFCFeliCaRequestSpecificationVersionResponse{
    statusFlag1: Swift.Int
    statusFlag2: Swift.Int
    basicVersion: Foundation.Data
    optionVersion: Foundation.Data
}