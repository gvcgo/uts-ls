import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFSetCallBacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     * @paramLabel equal
     * @paramLabel hash
     */
    constructor(version: Swift.Int, retain: CoreFoundation.CFSetRetainCallBack, release: CoreFoundation.CFSetReleaseCallBack, copyDescription: CoreFoundation.CFSetCopyDescriptionCallBack, equal: CoreFoundation.CFSetEqualCallBack, hash: CoreFoundation.CFSetHashCallBack);
}