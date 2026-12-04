import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFDictionaryKeyCallBacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     * @paramLabel equal
     * @paramLabel hash
     */
    constructor(version: Swift.Int, retain: CoreFoundation.CFDictionaryRetainCallBack, release: CoreFoundation.CFDictionaryReleaseCallBack, copyDescription: CoreFoundation.CFDictionaryCopyDescriptionCallBack, equal: CoreFoundation.CFDictionaryEqualCallBack, hash: CoreFoundation.CFDictionaryHashCallBack);
}