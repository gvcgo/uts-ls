import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRControllerFactoryParams extends ObjectiveC.NSObject{
    storageDelegate: Matter.MTRPersistentStorageDelegate
    otaProviderDelegate: Matter.MTROTAProviderDelegate
    paaCerts: Foundation.Data[]
    cdCerts: Foundation.Data[]
    port: Foundation.NSNumber
    startServer: Swift.Bool
    /**
     * @paramLabel storage
     */
    constructor(storage: Matter.MTRPersistentStorageDelegate);
}