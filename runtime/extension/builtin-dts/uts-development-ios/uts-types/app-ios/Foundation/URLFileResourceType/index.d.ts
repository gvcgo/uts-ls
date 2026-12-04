import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Possible values for the type of file resource.
 */
export class URLFileResourceType{
    /**
     * Creates a file resource type from the provided constant string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The resource is a named pipe.
     */
    static namedPipe: Foundation.URLFileResourceType
    /**
     * The resource is a character special file.
     */
    static characterSpecial: Foundation.URLFileResourceType
    /**
     * The resource is a directory.
     */
    static directory: Foundation.URLFileResourceType
    /**
     * The resource is a block special file.
     */
    static blockSpecial: Foundation.URLFileResourceType
    /**
     * The resource is a regular file.
     */
    static regular: Foundation.URLFileResourceType
    /**
     * The resource is a symbolic link.
     */
    static symbolicLink: Foundation.URLFileResourceType
    /**
     * The resource is a socket.
     */
    static socket: Foundation.URLFileResourceType
    /**
     * The resource’s type is unknown.
     */
    static unknown: Foundation.URLFileResourceType
}