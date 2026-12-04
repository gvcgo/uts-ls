import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFArrayCallBacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     * @paramLabel equal
     */
    constructor(version: Swift.Int, retain: CoreFoundation.CFArrayRetainCallBack, release: CoreFoundation.CFArrayReleaseCallBack, copyDescription: CoreFoundation.CFArrayCopyDescriptionCallBack, equal: CoreFoundation.CFArrayEqualCallBack);
}