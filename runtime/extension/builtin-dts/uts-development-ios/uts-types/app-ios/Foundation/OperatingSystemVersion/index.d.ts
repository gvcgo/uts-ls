import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A structure that contains version information about the currently executing operating system, including major, minor, and patch version numbers.
 */
export class OperatingSystemVersion{
    /**
     * Creates an operating system version with the provided values.
     */
    constructor();
    /**
     * Creates an operating system version with the provided values.
     * @paramLabel majorVersion
     * @paramLabel minorVersion
     * @paramLabel patchVersion
     */
    constructor(majorVersion: Swift.Int, minorVersion: Swift.Int, patchVersion: Swift.Int);
}