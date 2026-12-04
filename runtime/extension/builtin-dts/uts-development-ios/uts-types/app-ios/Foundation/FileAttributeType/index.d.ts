import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Values representing a file’s type attribute.
 */
export class FileAttributeType{
    /**
     * Creates a file attribute type value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A directory.
     */
    static typeDirectory: Foundation.FileAttributeType
    /**
     * A regular file.
     */
    static typeRegular: Foundation.FileAttributeType
    /**
     * A symbolic link.
     */
    static typeSymbolicLink: Foundation.FileAttributeType
    /**
     * A socket.
     */
    static typeSocket: Foundation.FileAttributeType
    /**
     * A character special file.
     */
    static typeCharacterSpecial: Foundation.FileAttributeType
    /**
     * A block special file.
     */
    static typeBlockSpecial: Foundation.FileAttributeType
    /**
     * A file whose type is unknown.
     */
    static typeUnknown: Foundation.FileAttributeType
}