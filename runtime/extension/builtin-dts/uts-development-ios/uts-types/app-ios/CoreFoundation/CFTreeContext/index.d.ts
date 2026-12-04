import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFTreeContext{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: CoreFoundation.CFTreeRetainCallBack, release: CoreFoundation.CFTreeReleaseCallBack, copyDescription: CoreFoundation.CFTreeCopyDescriptionCallBack);
}