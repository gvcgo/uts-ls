export * from "./Mode"
export * from "./Value"

import * as CoreMedia from 'CoreMedia';

/**
 * A structure that contains attachments.
 */
export class CMAttachmentBearerAttachments{
    /**
     * Removes all attachments from this object.
     */
    removeAll(): void;
    /**
     * A dictionary of attachments to not copy when propagating attachments from one object to another.
     */
    nonPropagated: 
    /**
     * A dictionary of attachments to copy when propagating attachments from one object to another.
     */
    propagated: 
    /**
     * Sets a collection of attachments on the object.
     * @paramLabel _
     * @paramLabel mode
     */
    merge(param1: , mode: CoreMedia.CMAttachmentBearerAttachments.Mode): void;
}