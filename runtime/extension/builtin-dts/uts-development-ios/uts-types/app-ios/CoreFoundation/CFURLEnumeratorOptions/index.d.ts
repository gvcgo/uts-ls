import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFURLEnumeratorOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static descendRecursively: CoreFoundation.CFURLEnumeratorOptions
    static skipInvisibles: CoreFoundation.CFURLEnumeratorOptions
    static generateFileReferenceURLs: CoreFoundation.CFURLEnumeratorOptions
    static skipPackageContents: CoreFoundation.CFURLEnumeratorOptions
    static includeDirectoriesPreOrder: CoreFoundation.CFURLEnumeratorOptions
    static includeDirectoriesPostOrder: CoreFoundation.CFURLEnumeratorOptions
    static generateRelativePathURLs: CoreFoundation.CFURLEnumeratorOptions
}