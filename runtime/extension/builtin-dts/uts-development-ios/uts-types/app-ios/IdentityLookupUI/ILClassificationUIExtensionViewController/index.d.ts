import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as IdentityLookup from 'IdentityLookup';
import * as IdentityLookupUI from 'IdentityLookupUI';

export class ILClassificationUIExtensionViewController extends UIKit.UIViewController{
    extensionContext: IdentityLookupUI.ILClassificationUIExtensionContext
    /**
     * @paramLabel for
     */
    prepare(_for: IdentityLookup.ILClassificationRequest): void;
    /**
     * @paramLabel for
     */
    classificationResponse(_for: IdentityLookup.ILClassificationRequest): IdentityLookup.ILClassificationResponse;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}