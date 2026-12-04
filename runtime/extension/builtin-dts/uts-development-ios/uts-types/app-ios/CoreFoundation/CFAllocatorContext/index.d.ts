import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFAllocatorContext{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel info
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel copyDescription
     * @paramLabel allocate
     * @paramLabel reallocate
     * @paramLabel deallocate
     * @paramLabel preferredSize
     */
    constructor(version: Swift.Int, info: Swift.UnsafeMutableRawPointer, retain: CoreFoundation.CFAllocatorRetainCallBack, release: CoreFoundation.CFAllocatorReleaseCallBack, copyDescription: CoreFoundation.CFAllocatorCopyDescriptionCallBack, allocate: CoreFoundation.CFAllocatorAllocateCallBack, reallocate: CoreFoundation.CFAllocatorReallocateCallBack, deallocate: CoreFoundation.CFAllocatorDeallocateCallBack, preferredSize: CoreFoundation.CFAllocatorPreferredSizeCallBack);
}