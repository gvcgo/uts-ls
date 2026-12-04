import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Protection level values that can be associated with a file attribute key.
 */
export class FileProtectionType{
    /**
     * Creates a file protection type value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The file has no special protections associated with it.
     */
    static none: Foundation.FileProtectionType
    /**
     * The file is stored in an encrypted format on disk and cannot be read from or written to while the device is locked or booting.
     */
    static complete: Foundation.FileProtectionType
    /**
     * The file is stored in an encrypted format on disk after it is closed.
     */
    static completeUnlessOpen: Foundation.FileProtectionType
    /**
     * The file is stored in an encrypted format on disk and cannot be accessed until after the device has booted.
     */
    static completeUntilFirstUserAuthentication: Foundation.FileProtectionType
}