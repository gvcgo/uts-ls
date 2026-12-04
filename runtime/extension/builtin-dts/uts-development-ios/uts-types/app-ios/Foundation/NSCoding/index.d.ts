import * as Foundation from 'Foundation';

/**
 * A protocol that enables an object to be encoded and decoded for archiving and distribution.
 */
export interface NSCoding<NSCoding>{
    /**
     * Encodes the receiver using a given archiver.
     * @paramLabel with
     */
    encode<NSCoding>(_with: Foundation.NSCoder): void;
    /**
     * Returns an object initialized from data in a given unarchiver.
     * @paramLabel coder
     */
    constructor<NSCoding>(coder: Foundation.NSCoder);
}