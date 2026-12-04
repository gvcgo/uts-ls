import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An interface that enables the delegate of a metadata query to provide substitute results or attributes.
 */
export interface NSMetadataQueryDelegate<NSMetadataQueryDelegate> extends NSObjectProtocol{
    /**
     * Returns a different value for a given attribute and value.
     * @paramLabel _
     * @paramLabel replacementObjectForResultObject
     */
    metadataQuery<NSMetadataQueryDelegate>(param1: Foundation.NSMetadataQuery, replacementObjectForResultObject: Foundation.NSMetadataItem): any;
    /**
     * Returns a different value for a given attribute and value.
     * @paramLabel _
     * @paramLabel replacementValueForAttribute
     * @paramLabel value
     */
    metadataQuery<NSMetadataQueryDelegate>(param1: Foundation.NSMetadataQuery, replacementValueForAttribute: Swift.String, value: any): any;
}