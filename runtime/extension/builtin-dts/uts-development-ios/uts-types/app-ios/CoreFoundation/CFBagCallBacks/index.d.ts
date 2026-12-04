import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFBagCallBacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     * @paramLabel equal
     * @paramLabel hash
     */
    constructor(version: Swift.Int, retain: CoreFoundation.CFBagRetainCallBack, release: CoreFoundation.CFBagReleaseCallBack, copyDescription: CoreFoundation.CFBagCopyDescriptionCallBack, equal: CoreFoundation.CFBagEqualCallBack, hash: CoreFoundation.CFBagHashCallBack);
}